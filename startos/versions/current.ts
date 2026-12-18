import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '5.3.0:1',
  releaseNotes: {
    en_US:
      'A service asking to read a TREK account can now show the Approve Access task on its own page.',
    es_ES:
      'Un servicio que solicita leer una cuenta de TREK ahora puede mostrar la tarea de aprobación de acceso en su propia página.',
    de_DE:
      'Ein Dienst, der ein TREK-Konto lesen möchte, kann die Aufgabe zur Zugriffsgenehmigung jetzt auf seiner eigenen Seite anzeigen.',
    pl_PL:
      'Usługa prosząca o odczyt konta TREK może teraz pokazać zadanie zatwierdzenia dostępu na własnej stronie.',
    fr_FR:
      "Un service qui demande à lire un compte TREK peut désormais afficher la tâche d'approbation de l'accès sur sa propre page.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
