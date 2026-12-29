# Política de seguridad

## Reportar un fallo

No abras un *issue* público: así el fallo quedaría a la vista antes de arreglarse. Usa el canal privado de GitHub:
[Reportar en privado](https://github.com/AleReyes77/AleReyes77.github.io/security/advisories/new).

Cuenta los pasos para repetirlo y qué podría lograr un atacante. Recibirás una primera respuesta en un plazo de 7 días.

## Cómo se protege la página

- Es estática: no tiene servidor propio, formularios, cookies ni analítica.
- El navegador solo ejecuta código de este repositorio (CSP), sin guiones en línea ni bibliotecas externas.
- Lo que lee de GitHub se escribe como texto, nunca como HTML, y los enlaces se validan antes de mostrarse.
- `main` no se puede reescribir ni borrar, y cada versión queda firmada por GitHub junto con su SBOM.
