import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '5.2.2:0',
  releaseNotes: {
    en_US:
      'Updated TREK to 5.2.2, which fixes three security issues: a password reset link kept working after the account’s email changed, a member removed from a trip kept receiving its live updates, and sign-in codes outlived the session they came from. It also fixes many smaller bugs. Full release notes: https://github.com/liketrek/TREK/releases/tag/v5.2.2',
    es_ES:
      'TREK se actualizó a 5.2.2, que corrige tres problemas de seguridad: un enlace para restablecer la contraseña seguía funcionando después de cambiar el correo de la cuenta, un miembro eliminado de un viaje seguía recibiendo sus actualizaciones en directo y los códigos de inicio de sesión seguían valiendo después de cerrarse la sesión de la que salieron. También corrige muchos errores menores. Notas completas: https://github.com/liketrek/TREK/releases/tag/v5.2.2',
    de_DE:
      'TREK wurde auf 5.2.2 aktualisiert. Die Version behebt drei Sicherheitsprobleme: Ein Link zum Zurücksetzen des Passworts funktionierte weiter, nachdem sich die E-Mail-Adresse des Kontos geändert hatte, ein aus einer Reise entferntes Mitglied erhielt weiter deren Live-Updates, und Anmeldecodes blieben nach dem Ende der Sitzung gültig, aus der sie stammten. Außerdem behebt sie viele kleinere Fehler. Vollständige Versionshinweise: https://github.com/liketrek/TREK/releases/tag/v5.2.2',
    pl_PL:
      'Zaktualizowano TREK do 5.2.2, które usuwa trzy problemy z bezpieczeństwem: link do resetowania hasła działał nadal po zmianie adresu e-mail konta, członek usunięty z podróży dalej otrzymywał jej aktualizacje na żywo, a kody logowania pozostawały ważne po zakończeniu sesji, z której pochodziły. Naprawia też wiele drobniejszych błędów. Pełne informacje o wydaniu: https://github.com/liketrek/TREK/releases/tag/v5.2.2',
    fr_FR:
      "TREK passe en 5.2.2, qui corrige trois problèmes de sécurité : un lien de réinitialisation du mot de passe restait valable après un changement de l'e-mail du compte, un membre retiré d'un voyage continuait de recevoir ses mises à jour en direct, et les codes de connexion restaient utilisables après la fin de la session dont ils venaient. Elle corrige aussi de nombreux bugs mineurs. Notes de version complètes : https://github.com/liketrek/TREK/releases/tag/v5.2.2",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
