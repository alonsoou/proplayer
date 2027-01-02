import UIKit
import Capacitor
import AuthenticationServices

/// Pantalla del juego. Registra el inicio de sesión con Apple y la tienda, que no necesitan bibliotecas de terceros.
class JuegoViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(EntrarApplePlugin())
        bridge?.registerPluginInstance(TiendaPlugin())
    }
}

/// Abre la hoja de Apple y devuelve el pase de identidad y el código de un solo uso con el que el servidor retira el permiso al borrar la cuenta.
@objc(EntrarApplePlugin)
class EntrarApplePlugin: CAPPlugin, CAPBridgedPlugin, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    let identifier = "EntrarApplePlugin"
    let jsName = "EntrarApple"
    let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "entrar", returnType: CAPPluginReturnPromise)]
    private var pendiente: CAPPluginCall?

    @objc func entrar(_ call: CAPPluginCall) {
        guard let sello = call.getString("nonce"), !sello.isEmpty else {
            call.reject("Falta el sello", "SELLO")
            return
        }
        DispatchQueue.main.async {
            if self.pendiente != nil {
                call.reject("Ya hay una hoja abierta", "OCUPADO")
                return
            }
            self.pendiente = call
            let pedido = ASAuthorizationAppleIDProvider().createRequest()
            pedido.requestedScopes = [.email]
            pedido.nonce = sello
            let hoja = ASAuthorizationController(authorizationRequests: [pedido])
            hoja.delegate = self
            hoja.presentationContextProvider = self
            hoja.performRequests()
        }
    }

    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        return bridge?.viewController?.view.window ?? ASPresentationAnchor()
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        let call = pendiente
        pendiente = nil
        guard let c = authorization.credential as? ASAuthorizationAppleIDCredential,
              let datos = c.identityToken, let pase = String(data: datos, encoding: .utf8) else {
            call?.reject("Apple no entregó el pase", "SIN_PASE")
            return
        }
        call?.resolve(["idToken": pase, "codigo": c.authorizationCode.flatMap { String(data: $0, encoding: .utf8) } ?? ""])
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        let call = pendiente
        pendiente = nil
        let cancelo = (error as? ASAuthorizationError)?.code == .canceled
        call?.reject(error.localizedDescription, cancelo ? "CANCELADO" : "APPLE")
    }
}
