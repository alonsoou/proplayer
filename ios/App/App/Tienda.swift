import Capacitor
import StoreKit

/// Venta de diamantes con la App Store (StoreKit 2). Solo entrega compras que Apple firmó; el juego las cierra después de guardar los diamantes.
@objc(TiendaPlugin)
class TiendaPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "TiendaPlugin"
    let jsName = "Tienda"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "productos", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "comprar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pagadas", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "cerrar", returnType: CAPPluginReturnPromise)
    ]
    private var avisos: Task<Void, Never>?

    /// Compras que se aprueban después, por ejemplo con permiso de un adulto
    override func load() {
        avisos = Task { [weak self] in
            for await resultado in StoreKit.Transaction.updates {
                if case .verified = resultado { self?.notifyListeners("pagada", data: [:]) }
            }
        }
    }

    deinit { avisos?.cancel() }

    private func datos(_ t: StoreKit.Transaction) -> [String: Any] {
        return ["token": "apple-\(t.id)", "id": t.productID, "n": t.purchasedQuantity]
    }

    @objc func productos(_ call: CAPPluginCall) {
        let ids = call.getArray("ids", String.self) ?? []
        Task {
            do {
                let lista = try await Product.products(for: ids)
                call.resolve(["productos": lista.map { ["id": $0.id, "precio": $0.displayPrice] }])
            } catch {
                call.reject(error.localizedDescription, "TIENDA")
            }
        }
    }

    @objc func comprar(_ call: CAPPluginCall) {
        let id = call.getString("id") ?? ""
        Task { @MainActor in
            do {
                guard let producto = try await Product.products(for: [id]).first else {
                    call.reject("La App Store no entregó el producto", "TIENDA")
                    return
                }
                switch try await producto.purchase() {
                case .success(.verified(let t)): call.resolve(self.datos(t))
                case .success(.unverified): call.reject("Apple no confirmó la compra", "TIENDA")
                case .userCancelled: call.reject("Cancelada", "CANCELADO")
                case .pending: call.reject("Pendiente", "ESPERA")
                @unknown default: call.reject("Resultado desconocido", "TIENDA")
                }
            } catch {
                call.reject(error.localizedDescription, "TIENDA")
            }
        }
    }

    @objc func pagadas(_ call: CAPPluginCall) {
        Task {
            var lista: [[String: Any]] = []
            for await resultado in StoreKit.Transaction.unfinished {
                if case .verified(let t) = resultado, t.revocationDate == nil { lista.append(self.datos(t)) }
            }
            call.resolve(["compras": lista])
        }
    }

    @objc func cerrar(_ call: CAPPluginCall) {
        let token = call.getString("token") ?? ""
        Task {
            for await resultado in StoreKit.Transaction.unfinished {
                if case .verified(let t) = resultado, "apple-\(t.id)" == token { await t.finish() }
            }
            call.resolve()
        }
    }
}
