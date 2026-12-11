import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '5.3.0:0',
  releaseNotes: {
    en_US:
      'Updated TREK to 5.3.0, which fixes 19 security issues. Collections become Places, the Atlas shows a 3D globe, Journeys can be shared with public links, and the app is redesigned for phones and desktops. Full release notes: https://github.com/liketrek/TREK/releases/tag/v5.3.0',
    es_ES:
      'TREK se actualizó a 5.3.0, que corrige 19 problemas de seguridad. Las colecciones pasan a ser Lugares, el Atlas muestra un globo en 3D, las travesías se pueden compartir con enlaces públicos y la aplicación tiene un diseño nuevo para móviles y ordenadores. Notas completas: https://github.com/liketrek/TREK/releases/tag/v5.3.0',
    de_DE:
      'TREK wurde auf 5.3.0 aktualisiert. Die Version behebt 19 Sicherheitsprobleme. Aus Sammlungen werden Orte, der Atlas zeigt einen 3D-Globus, Journeys lassen sich über öffentliche Links teilen, und die App ist für Smartphones und Desktop neu gestaltet. Vollständige Versionshinweise: https://github.com/liketrek/TREK/releases/tag/v5.3.0',
    pl_PL:
      'Zaktualizowano TREK do 5.3.0, które usuwa 19 problemów z bezpieczeństwem. Kolekcje stają się Miejscami, Atlas pokazuje globus 3D, dziennikiem podróży można się dzielić przez publiczne linki, a aplikacja ma nowy wygląd na telefonach i komputerach. Pełne informacje o wydaniu: https://github.com/liketrek/TREK/releases/tag/v5.3.0',
    fr_FR:
      "TREK passe en 5.3.0, qui corrige 19 problèmes de sécurité. Les collections deviennent les Lieux, l'Atlas affiche un globe en 3D, les journaux de voyage se partagent par des liens publics et l'application est repensée pour mobile et ordinateur. Notes de version complètes : https://github.com/liketrek/TREK/releases/tag/v5.3.0",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
