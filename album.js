/* No es tu madre: el álbum de las 50 fotos.
   Lo llama el cargador (módulo 61) en su tema. Todo empieza con albk50-
   El avance de cada personaje va guardado al final de su mensaje, en la clase de .albk50-j, y lo repite el mensaje siguiente:
   así la última página siempre sabe cómo va cada uno.
   Los textos de las fotos van cifrados en D para que no se lean al abrir el código.
   Para leerlos: JSON.parse(decodeURIComponent(atob(...))). Cada foto: título, frente, frente falso, reverso, reverso falso, lámpara, lámpara falsa, pista */
(function(){
/* ---------- números del evento ---------- */
var TOPE=3,        /* mensajes al día por personaje */
MIN=50,            /* palabras por mensaje */
SAL=3,             /* puñados de sal */
MUCHOS=4,          /* con estos intrusos, el álbum queda contaminado */
HUECOS=9,          /* con estos recuerdos perdidos, el álbum queda hueco */
FIJAS=[7,18,23,29,37,43,49],  /* falsas en todos los álbumes: el intruso y la foto de tu madre */
INTRUSO=[7,18,29,37,43,49],
OTRAS=[2,3,2,4,4]; /* cuántas falsas más le tocan a cada cuenta en cada capítulo */
var D=JSON.parse(decodeURIComponent(atob('JTVCJTVCJTIyVHUlMjBwcmltZXJhJTIwc2VtYW5hJTIyJTJDJTIyVHUlMjBtYWRyZSUyMGR1ZXJtZSUyMGVuJTIwZWwlMjBwaXNvJTIweSUyMHQlQzMlQkElMjBkdWVybWVzJTIwYSUyMHN1JTIwbGFkby4lMjBFbiUyMGxhJTIwcHVlcnRhJTIwY3VlbGdhJTIwdW5hJTIwc29nYSUyMGRlJTIwcGFqYS4lMjIlMkMwJTJDJTIyU2lldGUlMjBkJUMzJUFEYXMuJTIwTGElMjBzb2dhJTIwc2UlMjBzYWNhJTIwZWwlMjBkJUMzJUFEYSUyMDIxLiUyMiUyQyUyMlNpZXRlJTIwZCVDMyVBRGFzLiUyME5hY2klQzMlQjMlMjBlbCUyMDMxJTIwZGVsJTIwbWVzJTIwMyUyMGx1bmFyLiUyMiUyQyUyMmMlMjIlMkMwJTJDJTIyTG9zJTIwbWVzZXMlMjBsdW5hcmVzJTIwbGxlZ2FuJTIwaGFzdGElMjBlbCUyMGQlQzMlQURhJTIwMzAuJTIyJTVEJTJDJTVCJTIyTGElMjBjYXNhJTIyJTJDJTIyTGElMjBjYXNhJTIwZGUlMjB0dSUyMGFidWVsYSUyMHBvciUyMGZ1ZXJhLiUyMFRpZW5lJTIwdHJlcyUyMHB1ZXJ0YXMlMjBkZSUyMHBhcGVsLiUyMEhheSUyMHphcGF0b3MlMjBlbiUyMGVsJTIwcGlzby4lMjIlMkMlMjJMYSUyMGNhc2ElMjBkZSUyMHR1JTIwYWJ1ZWxhJTIwcG9yJTIwZnVlcmEuJTIwVGllbmUlMjBjdWF0cm8lMjBwdWVydGFzJTIwZGUlMjBwYXBlbC4lMjBIYXklMjB6YXBhdG9zJTIwZW4lMjBlbCUyMHBpc28uJTIyJTJDJTIyTGElMjBjYXNhJTIwZW4lMjBwcmltYXZlcmEuJTIyJTJDMCUyQyUyMmglMjIlMkMwJTJDJTIyTGElMjBjYXNhJTIwdGllbmUlMjB0cmVzJTIwcHVlcnRhcyUyMGRlJTIwcGFwZWwuJTIyJTVEJTJDJTVCJTIyRW4lMjBicmF6b3MlMjBkZSUyMHR1JTIwYWJ1ZWxvJTIyJTJDJTIyVHUlMjBhYnVlbG8lMjB0ZSUyMHRpZW5lJTIwZW4lMjBicmF6b3MuJTIwRXN0JUMzJUExJTIwc2VyaW8uJTIyJTJDMCUyQyUyMlR1JTIwYWJ1ZWxvJTIwbm8lMjBzYWIlQzMlQURhJTIwYyVDMyVCM21vJTIwdG9tYXJ0ZS4lMjIlMkMwJTJDJTIycyUyMiUyQyUyMkFwYXJlY2UlMjB1bmElMjBtYW5vJTIwbW9qYWRhJTIwZW4lMjBlbCUyMGhvbWJybyUyMGRlJTIwdHUlMjBhYnVlbG8uJTIyJTJDJTIyTGElMjBtYW5vJTIwbm8lMjBlcyUyMGRlJTIwdHUlMjBhYnVlbG8lMjBuaSUyMHR1eWEuJTIyJTVEJTJDJTVCJTIyRWwlMjBwYXRpbyUyMiUyQyUyMlRpZW5lcyUyMHRyZXMlMjBhJUMzJUIxb3MlMjB5JTIwanVlZ2FzJTIwZW4lMjBlbCUyMHBhdGlvLiUyMERldHIlQzMlQTFzJTIwaGF5JTIwY3VhdHJvJTIwdGluYWphcy4lMjBMYSUyMCVDMyVCQWx0aW1hJTIwdGllbmUlMjBsYSUyMHRhcGElMjBjb3JyaWRhLiUyMiUyQyUyMlRpZW5lcyUyMHRyZXMlMjBhJUMzJUIxb3MlMjB5JTIwanVlZ2FzJTIwZW4lMjBlbCUyMHBhdGlvLiUyMERldHIlQzMlQTFzJTIwaGF5JTIwY2luY28lMjB0aW5hamFzLiUyMExhJTIwJUMzJUJBbHRpbWElMjB0aWVuZSUyMGxhJTIwdGFwYSUyMGNvcnJpZGEuJTIyJTJDJTIyQWglQzMlQUQlMjBndWFyZCVDMyVBMWJhbW9zJTIwZWwlMjBraW1jaGkuJTIyJTJDMCUyQyUyMmglMjIlMkMwJTJDJTIyRW4lMjBlbCUyMHBhdGlvJTIwaGF5JTIwY3VhdHJvJTIwdGluYWphcy4lMjIlNUQlMkMlNUIlMjJUdSUyMHByaW1lciUyMGN1bXBsZWElQzMlQjFvcyUyMiUyQyUyMkN1bXBsZXMlMjB1biUyMGElQzMlQjFvLiUyMERlJTIwdG9kbyUyMGxvJTIwcXVlJTIwaGFiJUMzJUFEYSUyMGVuJTIwbGElMjBtZXNhJTJDJTIwYWdhcnJhc3RlJTIwZWwlMjBoaWxvLiUyMiUyQyUyMkN1bXBsZXMlMjB1biUyMGElQzMlQjFvLiUyMERlJTIwdG9kbyUyMGxvJTIwcXVlJTIwaGFiJUMzJUFEYSUyMGVuJTIwbGElMjBtZXNhJTJDJTIwYWdhcnJhc3RlJTIwbGElMjBjdWNoYXJhLiUyMiUyQyUyMkN1bXBsZSUyMHVuJTIwYSVDMyVCMW8uJTIwTGxvciVDMyVBOSUyMGRlJTIwY29udGVudGEuJTIyJTJDMCUyQyUyMmMlMjIlMkMwJTJDJTIyRW4lMjB0dSUyMHByaW1lciUyMGN1bXBsZWElQzMlQjFvcyUyMGFnYXJyYXN0ZSUyMGVsJTIwaGlsby4lMjIlNUQlMkMlNUIlMjJMYSUyMG1lc2ElMjBkZWwlMjBjdW1wbGVhJUMzJUIxb3MlMjIlMkMlMjJFc3QlQzMlQTFuJTIwbG9zJTIwc2lldGUlMjBzZW50YWRvcyUyMGElMjBsYSUyMG1lc2EuJTIwQ2FkYSUyMHVubyUyMHRpZW5lJTIwc3UlMjB0YXolQzMlQjNuJTIwZGUlMjBhcnJvei4lMjIlMkMlMjJFc3QlQzMlQTFuJTIwbG9zJTIwc2lldGUlMjBzZW50YWRvcyUyMGElMjBsYSUyMG1lc2EuJTIwRW4lMjBlbCUyMGFycm96JTIwZGUlMjB0dSUyMGFidWVsYSUyMGhheSUyMHVuYSUyMGN1Y2hhcmElMjBwYXJhZGEuJTIyJTJDJTIyU2FsaW1vcyUyMHRvZG9zJTIwY29uJTIwbG9zJTIwb2pvcyUyMGNlcnJhZG9zLiUyMiUyQzAlMkMlMjJoJTIyJTJDMCUyQyUyMkxhJTIwY3VjaGFyYSUyMHBhcmFkYSUyMGVzJTIwcGFyYSUyMGxvcyUyMG11ZXJ0b3MuJTIwQXF1JUMzJUFEJTIwZXN0JUMzJUExbiUyMHRvZG9zJTIwdml2b3MuJTIyJTVEJTJDJTVCJTIyTGElMjBzaWVzdGElMjIlMkMwJTJDJTIyVGllbmVzJTIwdHJlcyUyMGElQzMlQjFvcyUyMHklMjBkdWVybWVzLiUyMERldHIlQzMlQTFzJTIwZGUlMjBsYSUyMHB1ZXJ0YSUyMGRlJTIwcGFwZWwlMjBzZSUyMHZlJTIwbGElMjBzb21icmElMjBkZSUyMHVuYSUyMHBlcnNvbmElMjBkZSUyMHBpZS4lMjIlMkMwJTJDJTIyVGUlMjBkZWolQzMlQTklMjBkdXJtaWVuZG8lMjB5JTIwc2FsJUMzJUFEJTIwYSUyMGNvbXByYXIuJTIwTGElMjBjYXNhJTIwcXVlZCVDMyVCMyUyMHZhYyVDMyVBRGEuJTIyJTJDMCUyQyUyMkFwYXJlY2UlMjBsYSUyMGNhcmElMjBkZSUyMGxhJTIwcGVyc29uYS4lMjBFcyUyMGxpc2ElMkMlMjBzaW4lMjBvam9zJTIwbmklMjBib2NhLiUyMiUyQyUyMkxhJTIwY2FzYSUyMGVzdGFiYSUyMHZhYyVDMyVBRGEuJTIwRXMlMjBsYSUyMHByaW1lcmElMjBmb3RvJTIwZGVsJTIwaW50cnVzby4lMjIlNUQlMkMlNUIlMjJMYSUyMHB1ZXJ0YSUyMGRlJTIwbGElMjBjYWxsZSUyMiUyQyUyMkVzdCVDMyVBMXMlMjBlbiUyMGxhJTIwcHVlcnRhJTIwZGUlMjBsYSUyMGNhbGxlJTIwY29uJTIwdW5hJTIwcGVsb3RhLiUyMEhhY2UlMjBmciVDMyVBRG8uJTIyJTJDJTIyRXN0JUMzJUExcyUyMGVuJTIwbGElMjBwdWVydGElMjBkZSUyMGxhJTIwY2FsbGUlMjBjb24lMjB1bmElMjBwZWxvdGElMjB5JTIwdW4lMjBwZXJybyUyMGJsYW5jby4lMjBIYWNlJTIwZnIlQzMlQURvLiUyMiUyQyUyMkVzcGVyYWJhcyUyMGElMjB0dSUyMHBhZHJlJTIwdG9kYXMlMjBsYXMlMjB0YXJkZXMuJTIyJTJDMCUyQyUyMnMlMjIlMkMwJTJDJTIyRW4lMjBsYSUyMGNhc2ElMjBudW5jYSUyMGh1Ym8lMjBwZXJyby4lMjIlNUQlMkMlNUIlMjJUdSUyMHQlQzMlQURvJTIweSUyMGVsJTIwcG96byUyMiUyQyUyMlR1JTIwdCVDMyVBRG8lMjBzYWx1ZGElMjBjb24lMjBsYSUyMG1hbm8lMjBpenF1aWVyZGElMkMlMjBhbCUyMGxhZG8lMjBkZWwlMjBwb3pvLiUyMExlJTIwZmFsdGElMjBlbCUyMGRlZG8lMjBjaGljby4lMjIlMkMlMjJUdSUyMHQlQzMlQURvJTIwc2FsdWRhJTIwY29uJTIwbGElMjBtYW5vJTIwaXpxdWllcmRhJTJDJTIwYWwlMjBsYWRvJTIwZGVsJTIwcG96by4lMjBTZSUyMGxlJTIwdmVuJTIwbG9zJTIwY2luY28lMjBkZWRvcy4lMjIlMkMlMjJUZW4lQzMlQURhcyUyMHRyZXMlMjBhJUMzJUIxb3MuJTIwRWwlMjBwb3pvJTIwdG9kYXYlQzMlQURhJTIwZXN0YWJhJTIwYWJpZXJ0by4lMjIlMkMwJTJDJTIyYyUyMiUyQzAlMkMlMjJBJTIwdHUlMjB0JUMzJUFEbyUyMGxlJTIwZmFsdGElMjBlbCUyMGRlZG8lMjBjaGljbyUyMGRlJTIwbGElMjBtYW5vJTIwaXpxdWllcmRhLiUyMiU1RCUyQyU1QiUyMkxhcyUyMHMlQzMlQTFiYW5hcyUyMiUyQyUyMlR1JTIwbWFkcmUlMjBjdWVsZ2ElMjBzJUMzJUExYmFuYXMlMjBlbiUyMGVsJTIwcGF0aW8uJTIyJTJDMCUyQyUyMkVzZSUyMGQlQzMlQURhJTIwaHVibyUyMG11Y2hvJTIwdmllbnRvLiUyMiUyQzAlMkMlMjJoJTIyJTJDJTIyRGV0ciVDMyVBMXMlMjBkZSUyMGxhJTIwcyVDMyVBMWJhbmElMjBhcGFyZWNlJTIwdW5hJTIwcGVyc29uYSUyMGRlJTIwcGllLiUyMiUyQyUyMkRldHIlQzMlQTFzJTIwZGUlMjBsYSUyMHMlQzMlQTFiYW5hJTIwaGF5JTIwdW4lMjBjdWVycG8lMjBxdWUlMjBubyUyMHNlJTIwdmUlMjBkZSUyMGZyZW50ZS4lMjIlNUQlMkMlNUIlMjJFbCUyMHZlbG9yaW8lMjBkZSUyMHR1JTIwYWJ1ZWxvJTIyJTJDJTIySGF5JTIwdW4lMjByZXRyYXRvJTIwY29uJTIwY2ludGElMjBuZWdyYSUzQSUyMGVsJTIwZGUlMjB0dSUyMGFidWVsby4lMjBUdSUyMGFidWVsYSUyMGVzdCVDMyVBMSUyMHNlbnRhZGElMjBhbCUyMGxhZG8lMkMlMjBjb24lMjByb3BhJTIwZGUlMjBsdXRvLiUyMiUyQyUyMkhheSUyMGRvcyUyMHJldHJhdG9zJTIwY29uJTIwY2ludGElMjBuZWdyYSUzQSUyMGVsJTIwZGUlMjB0dSUyMGFidWVsbyUyMHklMjBlbCUyMGRlJTIwdHUlMjBhYnVlbGEuJTIwVHUlMjBhYnVlbGElMjBlc3QlQzMlQTElMjBzZW50YWRhJTIwYWwlMjBsYWRvJTJDJTIwY29uJTIwcm9wYSUyMGRlJTIwbHV0by4lMjIlMkMlMjJUZW4lQzMlQURhcyUyMGNpbmNvJTIwYSVDMyVCMW9zLiUyMFByZWd1bnRhc3RlJTIwY3UlQzMlQTFuZG8lMjBpYmElMjBhJTIwZGVzcGVydGFyLiUyMiUyQzAlMkMlMjJjJTIyJTJDMCUyQyUyMkVsJTIwJUMzJUJBbmljbyUyMG11ZXJ0byUyMGRlJTIwbGElMjBmYW1pbGlhJTIwZXMlMjB0dSUyMGFidWVsby4lMjIlNUQlMkMlNUIlMjJMYSUyMG1lc2ElMjBkZSUyMG5vY2hlJTIyJTJDJTIyVGllbmVzJTIwc2VpcyUyMGElQzMlQjFvcy4lMjBMYSUyMG1lc2ElMjBlc3QlQzMlQTElMjBzZXJ2aWRhJTIwZGUlMjBub2NoZSUyMHklMjBoYXklMjB1bmElMjBjdWNoYXJhJTIwcGFyYWRhJTIwZW4lMjBlbCUyMGFycm96LiUyMiUyQzAlMkMlMjJQcmltZXIlMjBKZXNhJTIwZGUlMjB0dSUyMGFidWVsby4lMjIlMkMwJTJDJTIyYyUyMiUyQyUyMkFwYXJlY2VuJTIwY3VhdHJvJTIwZGVkb3MlMjBhZ2FycmFkb3MlMjBhbCUyMGJpb21iby4lMjIlMkMlMjJEZXRyJUMzJUExcyUyMGRlbCUyMGJpb21ibyUyMGhheSUyMHVuYSUyMG1hbm8uJTIyJTVEJTJDJTVCJTIyTGElMjBub2NoZSUyMGRlJTIwQ2h1c2VvayUyMiUyQyUyMlR1JTIwZmFtaWxpYSUyMG1pcmElMjBlbCUyMGNpZWxvJTIwZW4lMjBDaHVzZW9rLiUyMFNvbiUyMHNlaXMuJTIwTGElMjBsdW5hJTIwZXN0JUMzJUExJTIwbGxlbmEuJTIyJTJDJTIyVHUlMjBmYW1pbGlhJTIwbWlyYSUyMGVsJTIwY2llbG8lMjBlbiUyMENodXNlb2suJTIwU29uJTIwc2Vpcy4lMjBMYSUyMGx1bmElMjBlc3QlQzMlQTElMjBkZWxnYWRhLiUyMiUyQyUyMlBlZGltb3MlMjB1biUyMGRlc2VvLiUyME5vJTIwbWUlMjBxdWlzaXN0ZSUyMGNvbnRhciUyMGVsJTIwdHV5by4lMjIlMkMwJTJDJTIyaCUyMiUyQzAlMkMlMjJFbiUyMENodXNlb2slMjBzaWVtcHJlJTIwaGF5JTIwbHVuYSUyMGxsZW5hLiUyMiU1RCUyQyU1QiUyMkxvcyUyMHBhc3RlbGl0b3MlMjIlMkMlMjJUdSUyMGFidWVsYSUyMHklMjB0dSUyMHQlQzMlQURhJTIwaGFjZW4lMjBwYXN0ZWxpdG9zJTIwZGUlMjBhcnJvei4lMjIlMkMwJTJDJTIyQ2h1c2VvayUyQyUyMDE1JTIwZGVsJTIwbWVzJTIwOCUyMGx1bmFyLiUyMExvcyUyMHR1eW9zJTIwcXVlZGFyb24lMjBjaHVlY29zLiUyMiUyQyUyMkNodXNlb2slMkMlMjA0JTIwZGVsJTIwbWVzJTIwNCUyMGx1bmFyLiUyMExvcyUyMHR1eW9zJTIwcXVlZGFyb24lMjBjaHVlY29zLiUyMiUyQyUyMmMlMjIlMkMwJTJDJTIyQ2h1c2VvayUyMGVzJTIwZWwlMjBkJUMzJUFEYSUyMDE1JTIwZGVsJTIwbWVzJTIwOCUyMGx1bmFyLiUyMiU1RCUyQyU1QiUyMkxhJTIwcmV2ZXJlbmNpYSUyMiUyQyUyMkhhY2VzJTIwbGElMjByZXZlcmVuY2lhJTIwZGVsYW50ZSUyMGRlJTIwdHUlMjBhYnVlbGEuJTIwRWxsYSUyMHRpZW5lJTIwdW4lMjBzb2JyZSUyMGVuJTIwbGElMjBtYW5vLiUyMiUyQzAlMkMlMjJBJUMzJUIxbyUyME51ZXZvLiUyMFRlbiVDMyVBRGFzJTIwc2lldGUlMjBhJUMzJUIxb3MuJTIwVGUlMjBkaSUyMHVuJTIwc29icmUlMjBjb24lMjBkaW5lcm8uJTIyJTJDJTIyQSVDMyVCMW8lMjBOdWV2by4lMjBUZW4lQzMlQURhcyUyMHNpZXRlJTIwYSVDMyVCMW9zLiUyMFR1JTIwYWJ1ZWxvJTIwdGUlMjBkaW8lMjB1biUyMHNvYnJlJTIwY29uJTIwZGluZXJvLiUyMiUyQyUyMnMlMjIlMkMwJTJDJTIyVHUlMjBhYnVlbG8lMjBtdXJpJUMzJUIzJTIwY3VhbmRvJTIwdGVuJUMzJUFEYXMlMjBjaW5jbyUyMGElQzMlQjFvcy4lMjIlNUQlMkMlNUIlMjJMYSUyMG5vY2hlJTIwZGUlMjBTZW9sbGFsJTIyJTJDJTIyVHVzJTIwcGFkcmVzJTIwbWlyYW4lMjBlbCUyMGNpZWxvJTIwbGElMjBub2NoZSUyMGRlJTIwU2VvbGxhbC4lMjBFc3QlQzMlQTElMjBuZWdybyUyQyUyMHNpbiUyMGx1bmEuJTIyJTJDJTIyVHVzJTIwcGFkcmVzJTIwbWlyYW4lMjBlbCUyMGNpZWxvJTIwbGElMjBub2NoZSUyMGRlJTIwU2VvbGxhbC4lMjBIYXklMjBsdW5hJTIwbGxlbmEuJTIyJTJDJTIySGFjJUMzJUFEYSUyMG11Y2hvJTIwZnIlQzMlQURvJTIwcGFyYSUyMGVzdGFyJTIwYWZ1ZXJhLiUyMiUyQzAlMkMlMjJoJTIyJTJDMCUyQyUyMkVuJTIwU2VvbGxhbCUyMG5vJTIwc2UlMjB2ZSUyMGxhJTIwbHVuYS4lMjIlNUQlMkMlNUIlMjJFbCUyMGRlc2F5dW5vJTIyJTJDJTIyRGVzYXl1bmFuJTIwc2VpcyUyMHBlcnNvbmFzLiUyMEVuJTIwbGElMjBtZXNhJTIwaGF5JTIwc2VpcyUyMHRhem9uZXMlMjBkZSUyMGFycm96LiUyMiUyQyUyMkRlc2F5dW5hbiUyMHNlaXMlMjBwZXJzb25hcy4lMjBFbiUyMGxhJTIwbWVzYSUyMGhheSUyMHNpZXRlJTIwdGF6b25lcyUyMGRlJTIwYXJyb3olMjB5JTIwdW5vJTIwdGllbmUlMjBsYSUyMGN1Y2hhcmElMjBwYXJhZGEuJTIyJTJDJTIyVW4lMjBkb21pbmdvLiUyMFRlbiVDMyVBRGFzJTIwc2lldGUlMjBhJUMzJUIxb3MuJTIyJTJDMCUyQyUyMmMlMjIlMkMwJTJDJTIyU29icmElMjB1biUyMHRheiVDMyVCM24lMjB5JTIwbGElMjBjdWNoYXJhJTIwcGFyYWRhJTIwZXMlMjBwYXJhJTIwbG9zJTIwbXVlcnRvcy4lMjIlNUQlMkMlNUIlMjJMYXMlMjB0aW5hamFzJTIwZW4lMjBDaHVzZW9rJTIyJTJDMCUyQyUyMlR1JTIwZmFtaWxpYSUyMHBvc2ElMjBqdW50byUyMGElMjBsYXMlMjB0aW5hamFzLiUyMFNvbiUyMHNlaXMlMjB5JTIwZW4lMjBsYSUyMGZvdG8lMjBoYXklMjBzaWV0ZS4lMjBMYSUyMCVDMyVCQWx0aW1hJTIwcGVyc29uYSUyMGxsZXZhJTIwcm9wYSUyMGRlJTIwbHV0byUyMHklMjB0aWVuZSUyMGxhJTIwY2FyYSUyMGxpc2EuJTIyJTJDMCUyQyUyMkNodXNlb2suJTIwU2FsaW1vcyUyMGxvcyUyMHNlaXMuJTIyJTJDMCUyQyUyMkFwYXJlY2UlMjB1biUyMGhpbG8lMjByb2pvLiUyMFZhJTIwZGVzZGUlMjBlbCUyMGN1ZWxsbyUyMGRlJTIwbGElMjAlQzMlQkFsdGltYSUyMHBlcnNvbmElMjBoYXN0YSUyMHR1JTIwbWFuby4lMjIlMkMlMjJFcyUyMGxhJTIwc2VndW5kYSUyMGZvdG8lMjBkZWwlMjBpbnRydXNvLiUyMEVyYW4lMjBzZWlzLiUyMiU1RCUyQyU1QiUyMkVsJTIwaW5jaWVuc28lMjIlMkMlMjJUdSUyMHBhZHJlJTIwcHJlbmRlJTIwZWwlMjBpbmNpZW5zbyUyMGRlbCUyMEplc2EuJTIwRWwlMjBodW1vJTIwbGUlMjB0YXBhJTIwbGElMjBjYXJhLiUyMiUyQzAlMkMlMjIlN0JwYWRyZSU3RCUyMGVuJTIwZWwlMjBKZXNhJTIwZGUlMjB0dSUyMGFidWVsby4lMjIlMkMlMjIqJTdCcGFkcmUlN0QqJTIwZW4lMjBlbCUyMEplc2ElMjBkZSUyMHR1JTIwYWJ1ZWxvLiUyMiUyQyUyMmglMjIlMkMwJTJDJTIyVW4lMjBub21icmUlMjBlbiUyMHRpbnRhJTIwcm9qYSUyMGVzJTIwZGUlMjB1biUyMG11ZXJ0by4lMjBUdSUyMHBhZHJlJTIwZXN0JUMzJUExJTIwdml2by4lMjIlNUQlMkMlNUIlMjJMYXMlMjBwZXJhcyUyMiUyQyUyMlR1JTIwYWJ1ZWxhJTIwZGVqYSUyMHBlcmFzJTIwZGVsYW50ZSUyMGRlbCUyMHJldHJhdG8lMjBkZSUyMHR1JTIwYWJ1ZWxvLiUyMEVsJTIwcmV0cmF0byUyMHRpZW5lJTIwY2ludGElMjBuZWdyYS4lMjIlMkMwJTJDJTIyQSUyMHR1JTIwYWJ1ZWxvJTIwbGUlMjBndXN0YWJhbiUyMGxhcyUyMHBlcmFzLiUyMiUyQzAlMkMlMjJjJTIyJTJDJTIyRGVsJTIwYWx0YXIlMjBzYWxlJTIwdW5hJTIwbWFubyUyMHklMjBhZ2FycmElMjB1bmElMjBwZXJhLiUyMiUyQyUyMkRlbCUyMGFsdGFyJTIwc2FsZSUyMHVuYSUyMG1hbm8uJTIyJTVEJTJDJTVCJTIyTG9zJTIwcG9zdGVzJTIyJTJDJTIyVGllbmVzJTIwb2NobyUyMGElQzMlQjFvcy4lMjBFc3QlQzMlQTFzJTIwZW50cmUlMjBkb3MlMjBwb3N0ZXMlMjBkZSUyMG1hZGVyYSUyMGNvbiUyMGNhcmEuJTIwU2UlMjBwb25lbiUyMHBhcmElMjBjdWlkYXIlMjBsb3MlMjBjYW1pbm9zLiUyMiUyQzAlMkMlMjJMZXMlMjBwdXNpc3RlJTIwbm9tYnJlJTIwYSUyMGxvcyUyMGRvcy4lMjIlMkMwJTJDJTIyaCUyMiUyQyUyMlVubyUyMGRlJTIwbG9zJTIwcG9zdGVzJTIwdGllbmUlMjBwaWVzLiUyMiUyQyUyMlVuJTIwcG9zdGUlMjBubyUyMHRpZW5lJTIwcGllcy4lMjIlNUQlMkMlNUIlMjJFbCUyMCVDMyVBMXJib2wlMjBkZSUyMGxhcyUyMGNpbnRhcyUyMiUyQyUyMlR1JTIwdCVDMyVBRGElMjBhbWFycmElMjB1bmElMjBjaW50YSUyMGVuJTIwZWwlMjAlQzMlQTFyYm9sJTIwZGVsJTIwY2FtaW5vLiUyMEFsJTIwbGFkbyUyMGhheSUyMHVuJTIwbW9udCVDMyVCM24lMjBkZSUyMHBpZWRyYXMuJTIyJTJDMCUyQyUyMlRlbiVDMyVBRGFzJTIwbnVldmUlMjBhJUMzJUIxb3MuJTIwVHUlMjB0JUMzJUFEYSUyMHF1ZXIlQzMlQURhJTIwaXJzZSUyMGElMjBCdXNhbi4lMjIlMkMlMjJUZW4lQzMlQURhcyUyMGRvY2UlMjBhJUMzJUIxb3MuJTIwVHUlMjB0JUMzJUFEYSUyMHF1ZXIlQzMlQURhJTIwaXJzZSUyMGElMjBCdXNhbi4lMjIlMkMlMjJzJTIyJTJDMCUyQyUyMlR1JTIwdCVDMyVBRGElMjBzZSUyMGZ1ZSUyMGN1YW5kbyUyMHRlbiVDMyVBRGFzJTIwZGlleiUyMGElQzMlQjFvcy4lMjIlNUQlMkMlNUIlMjJUdSUyMG1hZHJlJTIwZW4lMjBsYSUyMHBsYXlhJTIyJTJDMCUyQyUyMlR1JTIwbWFkcmUlMjBlc3QlQzMlQTElMjBlbiUyMGxhJTIwcGxheWElMkMlMjBkZSUyMGVzcGFsZGFzJTIwYWwlMjBtYXIuJTIyJTJDMCUyQyUyMiolN0JtYWRyZSU3RColN0NObyUyMGd1YXJkZXMlMjBlc3RhLiUyME5vJTIwZXMlMjB0dSUyMG1hZHJlLiUyMiUyQzAlMkMlMjJFbCUyMHBlbG8lMjBsZSUyMGNyZWNlJTIwaGFzdGElMjBsYSUyMGNpbnR1cmElMjB5JTIwZ290ZWElMjBhZ3VhLiUyMiUyQyUyMkVsJTIwbm9tYnJlJTIwZXN0JUMzJUExJTIwZW4lMjB0aW50YSUyMHJvamElMjB5JTIwdHUlMjBtYWRyZSUyMGVzdCVDMyVBMSUyMHZpdmEuJTIwQWRlbSVDMyVBMXMlMkMlMjBzaWVtcHJlJTIwdHV2byUyMGVsJTIwcGVsbyUyMGNvcnRvLiUyMiU1RCUyQyU1QiUyMlR1JTIwcGFkcmUlMjBlbiUyMGxhJTIwcGxheWElMjIlMkMlMjJUdSUyMHBhZHJlJTIwZXN0JUMzJUExJTIwZW4lMjBsYSUyMGFyZW5hJTJDJTIwY29uJTIwbG9zJTIwemFwYXRvcyUyMHB1ZXN0b3MuJTIyJTJDJTIyVHUlMjBwYWRyZSUyMGVzdCVDMyVBMSUyMGVuJTIwZWwlMjBtYXIlMkMlMjBjb24lMjBlbCUyMGFndWElMjBoYXN0YSUyMGVsJTIwcGVjaG8uJTIyJTJDJTIyVmVyYW5vLiUyMFRlbiVDMyVBRGFzJTIwb2NobyUyMGElQzMlQjFvcy4lMjIlMkMwJTJDJTIybCUyMiUyQzAlMkMlMjJUdSUyMHBhZHJlJTIwbm8lMjBzYWJlJTIwbmFkYXIlMjB5JTIwbm8lMjBzZSUyMG1ldGUlMjBhbCUyMG1hci4lMjIlNUQlMkMlNUIlMjJMYSUyMG5pZWJsYSUyMiUyQyUyMlRpZW5lcyUyMG51ZXZlJTIwYSVDMyVCMW9zLiUyMFR1JTIwZmFtaWxpYSUyMGNhbWluYSUyMHBvciUyMGxhJTIwcGxheWElMjBjb24lMjBuaWVibGEuJTIwRGUlMjBlc3BhbGRhcyUyMHNlJTIwY3VlbnRhbiUyMHNlaXMlMjBwZXJzb25hcy4lMjIlMkMlMjJUaWVuZXMlMjBudWV2ZSUyMGElQzMlQjFvcy4lMjBUdSUyMGZhbWlsaWElMjBjYW1pbmElMjBwb3IlMjBsYSUyMHBsYXlhJTIwY29uJTIwbmllYmxhLiUyMERlJTIwZXNwYWxkYXMlMjBzZSUyMGN1ZW50YW4lMjBzaWV0ZSUyMHBlcnNvbmFzLiUyMiUyQyUyMk5vJTIwc2UlMjB2ZSVDMyVBRGElMjBlbCUyMG1hci4lMjIlMkMwJTJDJTIybCUyMiUyQzAlMkMlMjJFbnRyZSUyMGxvcyUyMGNpbmNvJTIweSUyMGxvcyUyMGRpZXolMjBhJUMzJUIxb3MlMkMlMjBlbiUyMGxhJTIwY2FzYSUyMGVyYW4lMjBzZWlzLiUyMiU1RCUyQyU1QiUyMkxhJTIwcGllZHJhJTIwZGVsJTIwcG96byUyMiUyQyUyMlRpZW5lcyUyMG51ZXZlJTIwYSVDMyVCMW9zJTIweSUyMHRlJTIwc2VudGFzdGUlMjBlbiUyMGxhJTIwcGllZHJhJTIwcXVlJTIwdGFwYSUyMGVsJTIwcG96by4lMjIlMkMwJTJDJTIyQWglQzMlQUQlMjBubyUyMHNlJTIwanVlZ2EuJTIyJTJDMCUyQyUyMmglMjIlMkMlMjJMYSUyMHBpZWRyYSUyMGVzdCVDMyVBMSUyMGNvcnJpZGElMjB5JTIwaGF5JTIwY3VhdHJvJTIwZGVkb3MlMjBtb2phZG9zJTIwZW4lMjBlbCUyMGJvcmRlLiUyMiUyQyUyMkVsJTIwcG96byUyMGVzdGFiYSUyMHRhcGFkby4lMjBIYXklMjB1bmElMjBtYW5vJTIwcXVlJTIwc2FsZSUyMGRlJTIwYWRlbnRyby4lMjIlNUQlMkMlNUIlMjJFbCUyMGJvdGUlMjIlMkMlMjJQYXNlYXMlMjBlbiUyMGJvdGUlMjBjb24lMjB0dSUyMG1hZHJlLiUyMEVsbGElMjBsbGV2YSUyMGVsJTIwcGVsbyUyMGNvcnRvLiUyMiUyQyUyMlBhc2VhcyUyMGVuJTIwYm90ZSUyMGNvbiUyMHR1JTIwbWFkcmUuJTIwRWxsYSUyMGxsZXZhJTIwdW5hJTIwdHJlbnphJTIwbGFyZ2EuJTIyJTJDJTIyVGUlMjBtYXJlYXN0ZSUyMGElMjBsb3MlMjBjaW5jbyUyMG1pbnV0b3MuJTIyJTJDMCUyQyUyMmwlMjIlMkMwJTJDJTIyVHUlMjBtYWRyZSUyMHNpZW1wcmUlMjBoYSUyMHRlbmlkbyUyMGVsJTIwcGVsbyUyMGNvcnRvLiUyMiU1RCUyQyU1QiUyMkVsJTIwcHVlcnRvJTIyJTJDJTIyVHVzJTIwYWJ1ZWxvcyUyMGRlJTIwaiVDMyVCM3ZlbmVzJTJDJTIwZW4lMjBlbCUyMHB1ZXJ0byUyMGRlJTIwbGElMjBpc2xhLiUyMiUyQzAlMkMlMjJId2FuZ2NoZW9uJTJDJTIwMTk2OC4lMjIlMkMlMjJId2FuZ2p1JTJDJTIwMTk2OC4lMjIlMkMlMjJzJTIyJTJDMCUyQyUyMkxhJTIwaXNsYSUyMHNlJTIwbGxhbWElMjBId2FuZ2p1JTIwZGVzZGUlMjAxOTkxLiUyMEFudGVzJTIwc2UlMjBsbGFtYWJhJTIwSHdhbmdjaGVvbi4lMjIlNUQlMkMlNUIlMjJMYSUyMHR1bWJhJTIyJTJDMCUyQyUyMlRpZW5lcyUyMHNpZXRlJTIwYSVDMyVCMW9zLiUyMFR1JTIwZmFtaWxpYSUyMGNvbWUlMjBmcmVudGUlMjBhJTIwbGElMjB0dW1iYSUyMGRlJTIwdHUlMjBhYnVlbG8uJTIwU29uJTIwc2VpcyUyMHklMjBlbiUyMGxhJTIwZm90byUyMGhheSUyMHNpZXRlLiUyMExhJTIwJUMzJUJBbHRpbWElMjBwZXJzb25hJTIwZXN0JUMzJUExJTIwZGUlMjBwaWUlMkMlMjBjb24lMjByb3BhJTIwZGUlMjBsdXRvJTIweSUyMGxhJTIwY2FyYSUyMGxpc2EuJTIyJTJDMCUyQyUyMkZ1aW1vcyUyMGxvcyUyMHNlaXMlMjBhJTIwbGltcGlhciUyMGxhJTIwdHVtYmEuJTIyJTJDMCUyQyUyMkFwYXJlY2UlMjB1bmElMjBtYW5vJTIwZW5jaW1hJTIwZGUlMjB0dSUyMGhvbWJyby4lMjIlMkMlMjJFcyUyMGxhJTIwdGVyY2VyYSUyMGZvdG8lMjBkZWwlMjBpbnRydXNvLiUyMEZ1ZXJvbiUyMHNlaXMuJTIyJTVEJTJDJTVCJTIyTGElMjB2dWVsdGElMjBhJTIwY2FzYSUyMiUyQyUyMlRpZW5lcyUyMG9jaG8lMjBhJUMzJUIxb3MlMjB5JTIwdmllbmVzJTIwZHVybWllbmRvJTIwZW4lMjBlbCUyMGF1dG8lMkMlMjBkZSUyMG5vY2hlLiUyMiUyQzAlMkMlMjJUcmVzJTIwaG9yYXMlMjBkZSUyMHZpYWplJTIweSUyMG5vJTIwZGVzcGVydGFzdGUuJTIyJTJDMCUyQyUyMmglMjIlMkMlMjJFbiUyMGVsJTIwYXNpZW50byUyMGRlJTIwYWwlMjBsYWRvJTIwYXBhcmVjZSUyMHVuYSUyMHBlcnNvbmElMjBzZW50YWRhLiUyMiUyQyUyMkVuJTIwZWwlMjBhc2llbnRvJTIwZGUlMjBhbCUyMGxhZG8lMjBoYXklMjB1biUyMGN1ZXJwbyUyMHF1ZSUyMG5vJTIwc2UlMjB2ZSUyMGRlJTIwZnJlbnRlLiUyMiU1RCUyQyU1QiUyMlJldHJhdG8lMjBkZSUyMGZhbWlsaWElMjIlMkMlMjJUaWVuZXMlMjBkb2NlJTIwYSVDMyVCMW9zLiUyMEVuJTIwZWwlMjByZXRyYXRvJTIwc2FsZW4lMjBjaW5jbyUyMHBlcnNvbmFzLiUyMiUyQyUyMlRpZW5lcyUyMGRvY2UlMjBhJUMzJUIxb3MuJTIwRW4lMjBlbCUyMHJldHJhdG8lMjBzYWxlbiUyMHNlaXMlMjBwZXJzb25hcy4lMjBVbmElMjBlcyUyMHR1JTIwdCVDMyVBRGEuJTIyJTJDJTIyVHUlMjB0JUMzJUFEYSUyMGxsYW0lQzMlQjMlMjBkZXNkZSUyMEJ1c2FuJTIwcGFyYSUyMHNhbHVkYXIuJTIyJTJDMCUyQyUyMnMlMjIlMkMwJTJDJTIyVHUlMjB0JUMzJUFEYSUyMHNlJTIwZnVlJTIwY3VhbmRvJTIwdGVuJUMzJUFEYXMlMjBkaWV6JTIwYSVDMyVCMW9zJTIweSUyMG5vJTIwaGElMjB2dWVsdG8uJTIyJTVEJTJDJTVCJTIyVHVzJTIwcGFkcmVzJTIyJTJDJTIyVHVzJTIwcGFkcmVzJTIwZW4lMjBlbCUyMGVzdHVkaW8lMkMlMjBkZWxhbnRlJTIwZGUlMjB1bmElMjBjb3J0aW5hLiUyMiUyQzAlMkMlMjJTdSUyMGFuaXZlcnNhcmlvLiUyMFR1JTIwcGFkcmUlMjBubyUyMHF1ZXIlQzMlQURhJTIwaXIuJTIyJTJDMCUyQyUyMnMlMjIlMkMlMjJEZWJham8lMjBkZSUyMGxhJTIwY29ydGluYSUyMGFwYXJlY2VuJTIwZG9zJTIwcGllcyUyMG1vamFkb3MuJTIyJTJDJTIyRGV0ciVDMyVBMXMlMjBkZSUyMGxhJTIwY29ydGluYSUyMGhheSUyMHVuYSUyMHBlcnNvbmEuJTIyJTVEJTJDJTVCJTIyRWwlMjByZXRyYXRvJTIwZGUlMjB0dSUyMGFidWVsYSUyMiUyQyUyMlR1JTIwYWJ1ZWxhJTJDJTIwc29sYSUyMHklMjBzZXJpYSUyQyUyMGVuJTIwdW4lMjBtYXJjbyUyMHNpbiUyMGNpbnRhLiUyMiUyQyUyMlR1JTIwYWJ1ZWxhJTJDJTIwc29sYSUyMHklMjBzZXJpYSUyQyUyMGVuJTIwdW4lMjBtYXJjbyUyMGNvbiUyMGNpbnRhJTIwbmVncmEuJTIyJTJDJTIyRm90byUyMHBhcmElMjBtaSUyMHZlbG9yaW8uJTIwTWUlMjBsYSUyMHNhcXUlQzMlQTklMjBob3klMkMlMjBxdWUlMjBlc3RveSUyMGJpZW4lMjBwZWluYWRhLiUyMiUyQzAlMkMlMjJjJTIyJTJDMCUyQyUyMkxhJTIwY2ludGElMjBuZWdyYSUyMGVzJTIwZGUlMjBtdWVydG8lMjB5JTIwdHUlMjBhYnVlbGElMjBlc3QlQzMlQTElMjB2aXZhLiUyMiU1RCUyQyU1QiUyMlR1JTIwYWJ1ZWxhJTIwZGUlMjBqb3ZlbiUyMiUyQyUyMlR1JTIwYWJ1ZWxhJTIwZGUlMjBqb3ZlbiUyQyUyMGNvbiUyMHVuJTIwYWJhbmljby4lMjIlMkMwJTJDJTIyRXN0dWRpbyUyMEtpbSUyQyUyMDE5NjIuJTIyJTJDJTIyRXN0dWRpbyUyMEtpbSUyQyUyMDE5ODguJTIyJTJDJTIycyUyMiUyQzAlMkMlMjJFbCUyMEVzdHVkaW8lMjBLaW0lMjBzZSUyMHF1ZW0lQzMlQjMlMjBlbiUyMDE5ODUuJTIyJTVEJTJDJTVCJTIyRWwlMjB0ZWwlQzMlQjNuJTIwcGludGFkbyUyMiUyQyUyMlRpZW5lcyUyMHRyZWNlJTIwYSVDMyVCMW9zLiUyMFBvc2FzJTIwZGVsYW50ZSUyMGRlJTIwdW4lMjB0ZWwlQzMlQjNuJTIwY29uJTIwbW9udGElQzMlQjFhcyUyMHBpbnRhZGFzLiUyMiUyQzAlMkMlMjJObyUyMHF1ZXIlQzMlQURhcyUyMGlyLiUyMFNlJTIwbm90YS4lMjIlMkMwJTJDJTIycyUyMiUyQyUyMkRlbCUyMHRlbCVDMyVCM24lMjBzYWxlJTIwdW5hJTIwbWFubyUyMHklMjB0ZSUyMHRvY2ElMjBsYSUyMGNhcmEuJTIyJTJDJTIyRGVsJTIwdGVsJUMzJUIzbiUyMHNhbGUlMjB1bmElMjBtYW5vLiUyMiU1RCUyQyU1QiUyMlR1JTIwdCVDMyVBRG8lMjBlbiUyMGVsJTIwZXN0dWRpbyUyMiUyQyUyMlR1JTIwdCVDMyVBRG8lMjBwb3NhJTIwY29uJTIwbGFzJTIwbWFub3MlMjBlbiUyMGxhcyUyMHJvZGlsbGFzLiUyMEVuJTIwbGElMjBpenF1aWVyZGElMjBsZSUyMGZhbHRhJTIwZWwlMjBkZWRvJTIwY2hpY28uJTIyJTJDJTIyVHUlMjB0JUMzJUFEbyUyMHBvc2ElMjBjb24lMjBsYXMlMjBtYW5vcyUyMGVuJTIwbGFzJTIwcm9kaWxsYXMuJTIwU2UlMjBsZSUyMHZlbiUyMGxvcyUyMGRpZXolMjBkZWRvcy4lMjIlMkMlMjJGb3RvJTIwcGFyYSUyMHVuJTIwdHJhYmFqby4lMjBObyUyMHNlJTIwbG8lMjBkaWVyb24uJTIyJTJDMCUyQyUyMnMlMjIlMkMwJTJDJTIyQSUyMHR1JTIwdCVDMyVBRG8lMjBsZSUyMGZhbHRhJTIwZWwlMjBkZWRvJTIwY2hpY28lMjBkZSUyMGxhJTIwbWFubyUyMGl6cXVpZXJkYS4lMjIlNUQlMkMlNUIlMjJFbCUyMG1pc21vJTIwZXN0dWRpbyUyMiUyQzAlMkMlMjJPdHJvJTIwcmV0cmF0byUyMGRlJTIwZmFtaWxpYS4lMjBTb24lMjBjaW5jby4lMjBEZXRyJUMzJUExcyUyMGRlJTIwdHUlMjBtYWRyZSUyMGhheSUyMHVuYSUyMHBlcnNvbmElMjBjb24lMjBsYSUyMGNhcmElMjBsaXNhJTIwcXVlJTIwbGUlMjBhcG95YSUyMGxhJTIwbWFubyUyMGVuJTIwZWwlMjBob21icm8uJTIyJTJDMCUyQyUyMkVsJTIwZm90JUMzJUIzZ3JhZm8lMjBjb250JUMzJUIzJTIwY2luY28uJTIyJTJDMCUyQyUyMkFwYXJlY2UlMjB1bmElMjBjYXJhJTIwbGlzYSUyMHBlZ2FkYSUyMGElMjBsYSUyMGNhcmElMjBkZSUyMHR1JTIwbWFkcmUuJTIyJTJDJTIyRXMlMjBsYSUyMGN1YXJ0YSUyMGZvdG8lMjBkZWwlMjBpbnRydXNvLiUyMEVyYW4lMjBjaW5jby4lMjIlNUQlMkMlNUIlMjJFbCUyMG11cm8lMjIlMkMlMjJUdSUyMGFidWVsYSUyMGVzdCVDMyVBMSUyMGZyZW50ZSUyMGElMjB1biUyMG11cm8lMjBkZSUyMHBpZWRyYS4lMjBTZSUyMHZlJTIwc3UlMjBzb21icmEuJTIyJTJDJTIyVHUlMjBhYnVlbGElMjBlc3QlQzMlQTElMjBmcmVudGUlMjBhJTIwdW4lMjBtdXJvJTIwZGUlMjBwaWVkcmEuJTIwU2UlMjB2ZW4lMjBkb3MlMjBzb21icmFzLiUyMiUyQyUyMkxhcyUyMGN1YXRybyUyMGRlJTIwbGElMjB0YXJkZS4lMjBNdWNobyUyMHNvbC4lMjIlMkMwJTJDJTIyaCUyMiUyQzAlMkMlMjJVbmElMjBwZXJzb25hJTIwaGFjZSUyMHVuYSUyMHNvbGElMjBzb21icmEuJTIyJTVEJTJDJTVCJTIyVW4lMjB2ZWxvcmlvJTIyJTJDJTIyVHUlMjBmYW1pbGlhJTIwZXN0JUMzJUExJTIwZW4lMjB1biUyMHZlbG9yaW8lMkMlMjBjb24lMjByb3BhJTIwZGUlMjBsdXRvLiUyMiUyQzAlMkMlMjJWZWxvcmlvJTIwZGVsJTIwc2UlQzMlQjFvciUyMENob2klMkMlMjBlbCUyMHZlY2luby4lMjIlMkMlMjJWZWxvcmlvJTIwZGUlMjAlN0J0aW8lN0QuJTIyJTJDJTIyYyUyMiUyQzAlMkMlMjJFbCUyMCVDMyVCQW5pY28lMjBtdWVydG8lMjBkZSUyMGxhJTIwZmFtaWxpYSUyMGVzJTIwdHUlMjBhYnVlbG8uJTIwVHUlMjB0JUMzJUFEbyUyMGVzdCVDMyVBMSUyMHZpdm8uJTIyJTVEJTJDJTVCJTIyRWwlMjByZXRyYXRvJTIwZGUlMjB0dSUyMGFidWVsbyUyMiUyQyUyMkVsJTIwcmV0cmF0byUyMGRlJTIwdHUlMjBhYnVlbG8lMjBlbiUyMGxhJTIwcGFyZWQuJTIwVGllbmUlMjBjaW50YSUyMG5lZ3JhLiUyMiUyQzAlMkMlMjJTZSUyMGxvJTIwc2FjJUMzJUIzJTIwdW4lMjBtZXMlMjBhbnRlcyUyMGRlJTIwZW5mZXJtYXJzZS4lMjIlMkMlMjJTZSUyMGxvJTIwc2FjJUMzJUIzJTIwZWwlMjBkJUMzJUFEYSUyMHF1ZSUyMGN1bXBsaXN0ZSUyMHRyZWNlLiUyMiUyQyUyMmMlMjIlMkMwJTJDJTIyVHUlMjBhYnVlbG8lMjBtdXJpJUMzJUIzJTIwY3VhbmRvJTIwdGVuJUMzJUFEYXMlMjBjaW5jbyUyMGElQzMlQjFvcy4lMjIlNUQlMkMlNUIlMjJMYSUyMG1lc2ElMjBkZSUyMGVzdGUlMjBpbnZpZXJubyUyMiUyQyUyMkxhJTIwbWVzYSUyMGRlJTIwdHUlMjBhYnVlbGElMkMlMjBlc3RlJTIwaW52aWVybm8uJTIwSGF5JTIwY2luY28lMjB0YXpvbmVzJTIwZGUlMjBhcnJvei4lMjIlMkMlMjJMYSUyMG1lc2ElMjBkZSUyMHR1JTIwYWJ1ZWxhJTJDJTIwZXN0ZSUyMGludmllcm5vLiUyMEhheSUyMHNlaXMlMjB0YXpvbmVzJTIwZGUlMjBhcnJvei4lMjIlMkMlMjJWaW5pZXJvbiUyMHRvZG9zLiUyMFNvbW9zJTIwY2luY28uJTIyJTJDMCUyQyUyMmglMjIlMkMwJTJDJTIyRGVzZGUlMjBxdWUlMjBzZSUyMGZ1ZSUyMHR1JTIwdCVDMyVBRGElMkMlMjBzb24lMjBjaW5jby4lMjIlNUQlMkMlNUIlMjJMYSUyMHZlbnRhbmElMjIlMkMlMjJUdSUyMGFidWVsYSUyMGVzdCVDMyVBMSUyMGFsJTIwbGFkbyUyMGRlJTIwbGElMjB2ZW50YW5hLiUyMEFmdWVyYSUyMG5pZXZhLiUyMiUyQzAlMkMlMjJFc3RlJTIwaW52aWVybm8uJTIwTm8lMjBoYSUyMHBhcmFkbyUyMGRlJTIwbmV2YXIuJTIyJTJDMCUyQyUyMmglMjIlMkMlMjJBcGFyZWNlJTIwdW5hJTIwbWFubyUyMGFwb3lhZGElMjBlbiUyMGVsJTIwdmlkcmlvJTJDJTIwcG9yJTIwZnVlcmEuJTIyJTJDJTIySGF5JTIwdW5hJTIwbWFubyUyMHBvciUyMGZ1ZXJhJTIwZGUlMjBsYSUyMHZlbnRhbmEuJTIyJTVEJTJDJTVCJTIyTGElMjBmb3RvJTIwZGUlMjB0b2RvcyUyMiUyQzAlMkMlMjJUdSUyMGZhbWlsaWElMkMlMjBlc3RlJTIwaW52aWVybm8uJTIwTGElMjBwZXJzb25hJTIwZGVsJTIwY2VudHJvJTIwbGxldmElMjByb3BhJTIwZGUlMjBsdXRvJTIweSUyMHRpZW5lJTIwbGElMjBjYXJhJTIwbGlzYS4lMjBUJUMzJUJBJTIwZXN0JUMzJUExcyUyMGRlbGFudGUuJTIyJTJDMCUyQyUyMlBvciUyMGZpbiUyMHNhbGltb3MlMjB0b2Rvcy4lMjIlMkMwJTJDJTIyVG9kb3MlMjBhcGFyZWNlbiUyMGNvbiUyMGxhJTIwY2FyYSUyMGxpc2ElMkMlMjBtZW5vcyUyMHQlQzMlQkEuJTIyJTJDJTIyRXMlMjBsYSUyMHF1aW50YSUyMGZvdG8lMjBkZWwlMjBpbnRydXNvLiUyMEVzdCVDMyVBMSUyMGVuJTIwZWwlMjBjZW50cm8uJTIyJTVEJTJDJTVCJTIyTGElMjBwYXJlZCUyMGRlJTIwbGElMjBjYXNhJTIyJTJDJTIyRW4lMjBsYSUyMHBhcmVkJTIwaGF5JTIwdW4lMjByZXRyYXRvJTIwY29uJTIwY2ludGElMjBuZWdyYSUzQSUyMGVsJTIwZGUlMjB0dSUyMGFidWVsby4lMjIlMkMlMjJFbiUyMGxhJTIwcGFyZWQlMjBoYXklMjBkb3MlMjByZXRyYXRvcyUyMGNvbiUyMGNpbnRhJTIwbmVncmElM0ElMjBlbCUyMGRlJTIwdHUlMjBhYnVlbG8lMjB5JTIwZWwlMjB0dXlvLiUyMiUyQyUyMlBpbnQlQzMlQTklMjBsYSUyMHBhcmVkJTIwZXN0ZSUyMGludmllcm5vLiUyMiUyQzAlMkMlMjJoJTIyJTJDMCUyQyUyMkxhJTIwY2ludGElMjBuZWdyYSUyMGVzJTIwZGUlMjBtdWVydG8lMjB5JTIwdCVDMyVCQSUyMGVzdCVDMyVBMXMlMjBjb24lMjB2aWRhLiUyMiU1RCUyQyU1QiUyMkVsJTIwJUMzJUExbGJ1bSUyMG51ZXZvJTIyJTJDJTIyVHUlMjBhYnVlbGElMjBjb3NlJTIwdW4lMjAlQzMlQTFsYnVtJTJDJTIwZGUlMjBub2NoZS4lMjIlMkMwJTJDJTIyJTdCYWJ1ZWxhJTdEJTIwdGVybWluJUMzJUIzJTIwZWwlMjAlQzMlQTFsYnVtLiUyMiUyQyUyMiolN0JhYnVlbGElN0QqJTIwdGVybWluJUMzJUIzJTIwZWwlMjAlQzMlQTFsYnVtLiUyMiUyQyUyMmMlMjIlMkMwJTJDJTIyVW4lMjBub21icmUlMjBlbiUyMHRpbnRhJTIwcm9qYSUyMGVzJTIwZGUlMjB1biUyMG11ZXJ0by4lMjBUdSUyMGFidWVsYSUyMGVzdCVDMyVBMSUyMHZpdmEuJTIyJTVEJTJDJTVCJTIyVHUlMjBwdWVydGElMkMlMjBlc3RhJTIwbm9jaGUlMjIlMkMlMjJFcyUyMGxhJTIwcHVlcnRhJTIwZGUlMjB0dSUyMGNhc2ElMkMlMjBlc3RhJTIwbm9jaGUuJTIwTGElMjBzb2dhJTIwZXN0JUMzJUExJTIwY29ydGFkYSUyMHklMjBlbCUyMHBhcXVldGUlMjBlc3QlQzMlQTElMjBlbiUyMGVsJTIwcGlzby4lMjIlMkMwJTJDJTIySG95LiUyMiUyQzAlMkMlMjJjJTIyJTJDJTIyQWwlMjBsYWRvJTIwZGVsJTIwcGFxdWV0ZSUyMGFwYXJlY2VuJTIwZG9zJTIwcGllcyUyMG1vamFkb3MuJTIyJTJDJTIyQWwlMjBsYWRvJTIwZGVsJTIwcGFxdWV0ZSUyMGhheSUyMHVuYSUyMHBlcnNvbmEuJTIyJTVEJTJDJTVCJTIyRWwlMjB0YWxpc20lQzMlQTFuJTIwZGUlMjB0dSUyMHB1ZXJ0YSUyMiUyQyUyMkVsJTIwdGFsaXNtJUMzJUExbiUyMGRlJTIwdHUlMjBwdWVydGElMjBzZSUyMGVzdCVDMyVBMSUyMGRlc3BlZ2FuZG8uJTIyJTJDMCUyQyUyMkhveS4lMjBQb25sZSUyMG0lQzMlQTFzJTIwcGVnYW1lbnRvLiUyMiUyQyUyMkhveSUyQyUyMDMxJTIwZGVsJTIwbWVzJTIwMTElMjBsdW5hci4lMjIlMkMlMjJoJTIyJTJDMCUyQyUyMkxvcyUyMG1lc2VzJTIwbHVuYXJlcyUyMGxsZWdhbiUyMGhhc3RhJTIwZWwlMjBkJUMzJUFEYSUyMDMwLiUyMiU1RCUyQyU1QiUyMlR1JTIwbWVzYSUyQyUyMGFob3JhJTIyJTJDJTIyRXMlMjB0dSUyMG1lc2ElMkMlMjBhaG9yYS4lMjBFc3QlQzMlQTFuJTIwbG9zJTIwZG9zJTIwJUMzJUExbGJ1bWVzJTIweSUyMGxhJTIwaG9qYSUyMGRlJTIwdHUlMjBhYnVlbGEuJTIyJTJDJTIyRXMlMjB0dSUyMG1lc2ElMkMlMjBhaG9yYS4lMjBFc3QlQzMlQTFuJTIwbG9zJTIwZG9zJTIwJUMzJUExbGJ1bWVzJTJDJTIwbGElMjBob2phJTIwZGUlMjB0dSUyMGFidWVsYSUyMHklMjB1biUyMHRheiVDMyVCM24lMjBkZSUyMGFycm96JTIwY29uJTIwbGElMjBjdWNoYXJhJTIwcGFyYWRhLiUyMiUyQyUyMkhveS4lMjBIYWNlJTIwdW5hJTIwaG9yYS4lMjIlMkMwJTJDJTIycyUyMiUyQzAlMkMlMjJMYSUyMGN1Y2hhcmElMjBwYXJhZGElMjBlcyUyMGNvbWlkYSUyMHBhcmElMjB1biUyMG11ZXJ0by4lMjIlNUQlMkMlNUIlMjJUdSUyMGVzcGFsZGElMjIlMkMwJTJDJTIyU2FsZXMlMjB0JUMzJUJBJTJDJTIwZGUlMjBlc3BhbGRhcyUyQyUyMG1pcmFuZG8lMjBlc3RlJTIwJUMzJUExbGJ1bS4lMjBMYSUyMHZlbnRhbmElMjBlc3QlQzMlQTElMjBuZWdyYS4lMjIlMkMwJTJDJTIySG95LiUyMEhhY2UlMjBjaW5jbyUyMG1pbnV0b3MuJTIwRW4lMjB0dSUyMGNhc2ElMjBubyUyMGhheSUyMG0lQzMlQTFzJTIwZ2VudGUuJTIyJTJDMCUyQyUyMkVuJTIwbGElMjB2ZW50YW5hJTIwYXBhcmVjZSUyMHVuYSUyMGNhcmElMjBsaXNhLiUyMiUyQyUyMkVzJTIwbGElMjBzZXh0YSUyMGZvdG8lMjBkZWwlMjBpbnRydXNvLiUyMExhJTIwc2FjJUMzJUIzJTIwZGVzZGUlMjBkZXRyJUMzJUExcyUyMGRlJTIwdGkuJTIyJTVEJTJDJTVCJTIyTGElMjBwYXJlZCUyMGRlJTIwdHUlMjBjYXNhJTIyJTJDJTIyVW4lMjByZXRyYXRvJTIwZGUlMjB0dSUyMGZhbWlsaWElMjBlbiUyMGxhJTIwcGFyZWQlMjBkZSUyMHR1JTIwY2FzYS4lMjBTYWxlbiUyMGxvcyUyMGNpbmNvLiUyMiUyQzAlMkMlMjJFc3RhJTIwbm8lMjBlcyUyMHVuYSUyMGFkaXZpbmFuemEuJTIwRWxpZ2UlMjBzaSUyMGxhJTIwcXVpZXJlcy4lMjIlMkMwJTJDJTIyYyUyMiUyQzAlMkMlMjJFc3RhJTIwZm90byUyMG5vJTIwc3VtYSUyMG5pJTIwcmVzdGEuJTIwQ2FtYmlhJTIwc2VnJUMzJUJBbiUyMGxvcyUyMGludHJ1c29zJTIwcXVlJTIwZ3VhcmRhc3RlLiUyMiU1RCU1RA==')));
var CAP=['El patio y tu primer cumpleaños','Jesa y Chuseok','Montaña, pozo y playa','Estudio y velorios','Este invierno y esta noche'];
var GENERICA={c:['Aparece una mancha de cera de vela.',3],h:['Aparece una mancha de humedad.',4],s:['Aparece el sello rojo de la tienda que reveló la foto.',5],l:['Aparece una costra de sal.',6]};
/* el dado: nombre, ícono, qué pasa, qué roleas */
var CARA=[,
['Recuerdo claro','claro','Te acuerdas muy bien de una foto del capítulo que sigue. Es buena.','un recuerdo bonito con tu familia.'],
['Campana','campana','Suena una campana afuera y una foto del capítulo que sigue se cae boca abajo.','cómo suena la campana y qué haces.'],
['Humedad','humedad','El papel del álbum se moja.','de dónde sale el agua.'],
['La voz del pasillo','voz','Un familiar te habla desde el pasillo y te pide guardar una foto del capítulo que sigue. A veces dice la verdad y a veces miente.','qué te dice la voz y si le haces caso.'],
['Pasos en el piso','pasos','Oyes pasos descalzos en tu casa. Las fotos siguen igual.','por dónde caminan los pasos.'],
['Noche tranquila','noche','No pasa nada.','cómo sigues mirando fotos.']];
var PIDESAL=['Te arden los dedos','La sal se pone negra en tu mano','La casa huele a incienso','Se corta la luz un momento','El agua de tu vaso queda salada','Se te enfrían las manos'];
var FIN={L:['Álbum limpio','limpio','Te llevas tu álbum con las fotos de tu familia. La puerta de tu casa queda cerrada.'],H:['Álbum hueco','hueco','No entró casi ningún intruso, pero quemaste muchas fotos buenas. Tu álbum tiene huecos y hay cosas de tu familia que ya no recuerdas.'],C:['Álbum contaminado','contaminado','Guardaste demasiados intrusos. Ahora salen en las fotos de tu pared y hay una persona más en tu casa.']};
var QUIEN=['abuela','abuelo','madre','padre','tio'];

/* ---------- ayudantes ---------- */
var tema=(location.pathname.match(/^\/t(\d+)/)||[])[1],yo=window._userdata||{},uid=String(yo.user_id>0?yo.user_id:0),alb,IMG,gente={},ult=null,envia=0,U={},ver=null;
function $(s,r){return(r||document).querySelector(s)}
function $$(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function hoy(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/\D/g,'')}
function cuenta(s){return(s.match(/[^\s]+/g)||[]).length}
function ico(n){return'<i class="albk50-i albk50-i-'+n+'"></i>'}
function cifra(s){return encodeURIComponent(s).replace(/[^A-Za-z0-9%]/g,function(c){return'%'+c.charCodeAt(0).toString(16)}).replace(/%/g,'_')}
function descifra(s){try{return decodeURIComponent(s.replace(/_/g,'%'))}catch(x){return''}}
function plural(n,a,b){return n+' '+(n===1?a:b)}
function img(n,v){return IMG+((n*7919+v*104729+48271)*31%2176782336).toString(36)+'.webp'}
function azar(a,b){var x=((+a+1)*2654435761+b*40503+977)>>>0||1;return function(n){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x%n}}

/* ---------- el álbum de cada cuenta ---------- */
var hechas={};
function libres(c){var l=[],n;for(n=c*10-9;n<=c*10;n++)if(n!==50&&FIJAS.indexOf(n)<0)l.push(n);return l}
function falsas(id){
  if(hechas[id])return hechas[id];
  var F={},c,l,r,i;FIJAS.forEach(function(n){F[n]=1});
  for(c=1;c<6;c++){l=libres(c);r=azar(id,c);for(i=0;i<5;i++)r(9);for(i=0;i<OTRAS[c-1];i++)F[l.splice(r(l.length),1)[0]]=1}
  return hechas[id]=F;
}

/* ---------- estado de cada personaje ----------
   k: a abre, c capítulo, z cierra. p: minuto en que publicó. c: capítulos hechos. s: sal gastada.
   g: por capítulo, qué fotos guardó (un bit por foto). f: las caras del dado (al abrir y después de los capítulos 1 a 4). d, h: día y mensajes de ese día. n: los cinco nombres */
function guarda(e){return[e.k,e.p.toString(36),e.c,e.s].concat(e.g.map(function(x){return x.toString(36)}),[e.f,e.d,e.h],e.n.map(function(x){return cifra(x)||'0'})).join('-')}
function abre(s){var t=s.split('-');if(t.length!==17)return null;return{k:t[0],p:parseInt(t[1],36),c:+t[2],s:+t[3],g:t.slice(4,9).map(function(x){return parseInt(x,36)}),f:t[9],d:t[10],h:+t[11],n:t.slice(12).map(function(x){return x==='0'?'':descifra(x)})}}
function nuevo(){return{k:'',p:0,c:0,s:0,g:[0,0,0,0,0],f:'00000',d:hoy(),h:0,n:['','','','','']}}
function tira(e,cara){if(e.k!=='z'&&e.c<5&&cara)e.f=e.f.slice(0,e.c)+Math.min(6,Math.max(1,cara))+e.f.slice(e.c+1);return e}
function guardada(e,n){return e.g[Math.floor((n-1)/10)]>>((n-1)%10)&1}
/* cuentas: intrusos que se colaron, recuerdos perdidos y fotos manchadas */
function cuentas(id,e){
  var F=falsas(id),t={i:0,l:0,b:0,g:0,m:{},cap:[]},c,n,x,d;
  function mancha(c,cerca,lista){
    for(d=1;d<10;d++)for(x=-1;x<2;x+=2){n=cerca+d*x;if(n>c*10-10&&n<=c*10&&n!==50&&!F[n]&&guardada(e,n)&&!t.m[n]){t.m[n]=1;lista.push(n);return}}
  }
  for(c=1;c<=e.c;c++){
    var r={i:0,l:0,g:0,s:0,m:[],a:[]},mal=[];
    for(n=c*10-9;n<=c*10;n++){
      if(guardada(e,n)){r.g++;if(n!==50&&F[n]){r.i++;mal.push(n)}}else{r.s++;if(n!==50&&!F[n])r.l++}
    }
    mal.forEach(function(n){mancha(c,n,r.m)});
    t.i+=r.i;
    if(c<5&&e.f.charAt(c)==='3'&&t.i)mancha(c,c*10-5,r.a);
    r.l+=r.m.length+r.a.length;t.l+=r.l;t.g+=r.g;t.b+=r.s;t.cap.push(r);
  }
  return t;
}
function fin(t){return t.i>=MUCHOS?'C':t.l>=HUECOS?'H':'L'}
/* ayudas del dado en un capítulo */
function voz(id,e,c){
  if(e.c<c-1||!(e.f.charAt(c-1)==='4'||c===5&&e.f.indexOf('4')<0))return 0;
  var F=falsas(id),r=azar(id,40+c),m,l;r(7);m=r(2);l=libres(c).filter(function(n){return!!F[n]===!!m});return l[r(l.length)];
}
function claro(id,e,c){if(e.c<c-1||e.f.charAt(c-1)!=='1')return 0;var F=falsas(id),r=azar(id,60+c),l=libres(c).filter(function(n){return!F[n]});r(7);return l[r(l.length)]}
function campana(id,e,c){if(e.c<c-1||e.f.charAt(c-1)!=='2')return 0;var r=azar(id,80+c),l=libres(c).filter(function(n){return D[n-1][4]});r(7);return l[r(l.length)]}
function vozBien(id,e){var F=falsas(id),c,n;for(c=1;c<=Math.min(5,e.c);c++){n=voz(id,e,c);if(n&&!!guardada(e,n)===!F[n])return 1}return 0}

/* ---------- leer los mensajes ---------- */
function anota(id,n,e,g,m){if(!gente[id]||gente[id].e.p<=e.p)gente[id]={n:n,e:e,g:+g||0,m:+m||0}}
function lee(a,pg){
  var n=$('.ep-nom a[href^="/u"]',a),j=$('.albk50-j',a),r={id:n?n.getAttribute('href').replace(/\D/g,''):'',n:n?n.textContent.trim():'',j:j},m=(a.id.match(/\d+/)||[0])[0],d;
  if(!j)return r;
  (j.getAttribute('class')||'').split(/\s+/).forEach(function(x){
    if(x.indexOf('albk50-e-')===0)r.e=abre(x.slice(9));
    if(x.indexOf('albk50-u-')===0){var v=x.slice(9).split('-'),e=abre(v.slice(4).join('-'));if(e)anota(v[0],descifra(v[1]),e,v[2],v[3])}
  });
  d=$('dd',j);r.cara=d?parseInt(d.textContent,10)||0:0;
  if(r.e){tira(r.e,r.cara);anota(r.id,r.n,r.e,pg,m)}
  return r;
}
function revisa(doc,pg){
  var l=$$('article.ep',doc).filter(function(a){return!$('.albk50',a)}).map(function(a){return lee(a,pg)}),i;
  for(i=l.length-1;i>-1;i--)if(l[i].id&&(!l[i].j||l[i].e)){ult=l[i];break}
  return l;
}

/* ---------- la tarjeta de cada mensaje ---------- */
function efecto(id,e,c){   /* c: el capítulo que sigue */
  var v=+e.f.charAt(c-1),k=CARA[v],n,t,h='';
  if(k){t=k[2];
    if(v===1)t+=' <b>Es la foto '+claro(id,e,c)+'.</b>';
    if(v===2){n=campana(id,e,c);t+=' <b>El reverso de la foto '+n+(falsas(id)[n]?' es falso.':' está bien.')+'</b>'}
    if(v===3){n=c>1?cuentas(id,e).cap[c-2].a[0]:0;t+=n?' <b>Como tienes un intruso, se arruina la foto '+n+'.</b>':' No tienes intrusos, así que no se arruina ninguna foto.'}
    if(v===4)t+=' <b>Te pide la foto '+voz(id,e,c)+'.</b>';
    h=punto(k[1],'Dado: '+k[0],t+' <em>Rolea '+k[3]+'</em>');
  }
  if(c===5&&v!==4&&(n=voz(id,e,5)))h+=punto('voz','La voz del pasillo',CARA[4][2]+' <b>Te pide la foto '+n+'.</b> <em>Rolea '+CARA[4][3]+'</em>');
  return h;
}
function punto(i,b,t){return'<li>'+ico(i)+'<div><b>'+b+'</b>'+t+'</div></li>'}
function tarjeta(r){
  var e=r.e,c=e.c,t=cuentas(r.id,e),p,h='',n,s;
  if(e.k==='a')h='<h4>'+ico('paquete')+'Abres el paquete</h4><p>Adentro hay un álbum con 50 fotos, un álbum vacío y una hoja de tu abuela.</p><ul>'+efecto(r.id,e,1)+'</ul>';
  else if(e.k==='c'){
    p=t.cap[c-1];s=(r.j.textContent.match(/Sal: ([\d, ]+)/)||[])[1];
    h='<h4>'+ico('c'+c)+'Capítulo '+c+': '+CAP[c-1]+'</h4><div class="albk50-ti">';
    for(n=c*10-9;n<=c*10;n++)h+='<span class="'+(guardada(e,n)?'gu':'se')+(p.m.concat(p.a).indexOf(n)>-1?' ma':'')+'" title="Foto '+n+': '+(guardada(e,n)?'guardada':'sellada')+'">'+n+'</span>';
    h+='</div><ul>'+punto('intruso',p.i?'Se colaron '+plural(p.i,'intruso','intrusos'):'No se coló ningún intruso',p.i?(p.m.length?'Por eso '+(p.m.length>1?'se mancharon las fotos ':'se manchó la foto ')+lista(p.m)+'. ':'')+'<em>Rolea una señal en tu casa: olor a incienso, pasos o frío.</em>':'Ninguna foto falsa quedó en tu álbum.')
      +punto('perder',p.l?'Perdiste '+plural(p.l,'recuerdo','recuerdos'):'No perdiste recuerdos',p.l?'<em>Rolea qué olvidas: una cara, una comida o el nombre de un lugar.</em>':'Guardaste todas las fotos buenas de este capítulo.')
      +(s?punto('sal','Usaste sal','En '+(s.indexOf(',')>0?'las fotos ':'la foto ')+lista(s.trim().split(', '))+'. <em>Rolea '+s.trim().split(', ').map(function(n){return'«'+PIDESAL[(+n+ +r.id)%6]+'»'}).join(' y ')+'.</em>'):'')
      +(c<5?efecto(r.id,e,c+1):punto('final','Terminaste las 50 fotos','Falta cerrar tu álbum con un último mensaje.'))+'</ul>';
  }else{
    n=FIN[fin(t)];
    h='<h4>'+ico(n[1])+n[0]+'</h4><p>'+n[2]+'</p><div class="albk50-nu"><span><b>'+t.g+'</b>fotos guardadas</span><span><b>'+t.i+'</b>'+(t.i===1?'intruso':'intrusos')+'</span><span><b>'+t.l+'</b>'+(t.l===1?'recuerdo perdido':'recuerdos perdidos')+'</span><span><b>'+(SAL-e.s)+'</b>puñados de sal</span></div>'+ganado(r.id,e);
  }
  r.j.innerHTML='<div class="albk50-t">'+h+'</div>';r.j.classList.add('ya');
}
function lista(l){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' y '+l[l.length-1]}

/* ---------- premios ---------- */
function premia(id,e){
  if(e.k!=='z')return[];
  var t=cuentas(id,e),f=fin(t),g=INTRUSO.filter(function(n){return guardada(e,n)}).length,
  s={puntadas:1,uno:f==='L'&&!t.i&&t.l<3,seis:!g,voz:vozBien(id,e),casa:f==='H'&&!t.i&&!e.s,plato:f==='C'&&g===6,geumjul:1,bujeok:t.b>19,retrato:g>0,sello:27-t.l>24,esquinero:!e.s,reverso:!guardada(e,23)};
  return $$('.albk50-pr li',alb).filter(function(li){return!!s[li.dataset.r]});
}
function ganado(id,e){var l=premia(id,e);return l.length?'<div class="albk50-ga">'+l.map(function(li){return'<span><img src="'+$('img',li).getAttribute('src')+'" alt="" width="64" height="64">'+$('b',li).textContent+'</span>'}).join('')+'</div>':''}

/* ---------- lo que va eligiendo cada uno, antes de publicar ---------- */
var LLAVE;
function recuerda(){try{localStorage.setItem(LLAVE,JSON.stringify({d:U.d,s:U.s,n:U.n,c:U.c,rol:$('.albk50-tu textarea',alb).value}))}catch(x){}}
function trae0(){var x={};try{x=JSON.parse(localStorage.getItem(LLAVE))||{}}catch(y){}U={d:x.d||{},s:x.s||{},n:x.n||['','','','',''],c:0,foto:0,vuelta:0,luz:0,r:{},l:{}};$('.albk50-tu textarea',alb).value=x.rol||''}
function mio(){var g=gente[uid];return g?abre(guarda(g.e)):nuevo()}
function toca(e){return e.p&&e.k!=='z'&&e.c<5?e.c+1:0}   /* el capítulo que le toca */
function salUsada(e){return e.s+Object.keys(U.s).filter(function(n){return Math.ceil(n/10)===toca(e)}).length}
function staff(){return+yo.user_level>0}
function abierta(e,c){return c<=Math.max(1,e.k==='z'?5:toca(e)||e.c)||staff()}
function nombre(e,i){var n=(e.p?e.n:U.n)[i];return n?esc(n):'Tu '+['abuela','abuelo','madre','padre','tío'][i]}
function conNombres(s,e){return s.replace(/\{(\w+)\}/g,function(a,q){return nombre(e,QUIEN.indexOf(q))}).replace(/\*([^*]+)\*/g,'<s>$1</s>').replace('|','<br>')}

/* una foto, tal como la ve esta cuenta */
function foto(n,e){
  var q=D[n-1],fija=FIJAS.indexOf(n)>-1,F=ver===null?falsas(uid)[n]:fija||ver,o={n:n,f:n!==50&&F,t:q[0]},g;
  o.frente=o.f&&q[2]||q[1]||q[2];o.rev=o.f&&q[4]||q[3]||q[4];
  o.img=img(n,o.f&&q[2]&&!fija?1:0);
  if(o.f&&q[6]){o.lam=q[6];o.li=img(n,2)}else{g=GENERICA[q[5]||'c'];o.lam=g[0];o.li=img(0,g[1])}
  if(n===50){var t=Math.min(5,cuentas(uid,e).i);if(t){o.img=img(50,10+t);o.frente='Un retrato de tu familia en la pared de tu casa. Detrás de los cinco hay '+plural(t,'persona','personas')+' con la cara lisa.'}}
  o.sello=n===28||n===34;
  o.tinta=/\*/.test(o.rev)?'El nombre está escrito con tinta roja.':/\{/.test(o.rev)?'El nombre está escrito con tinta negra.':'';
  return o;
}

/* ---------- pintar el álbum ---------- */
function pinta(){
  var e=mio(),tc=toca(e),hecho,h,n,o,t=cuentas(uid,e),q;
  if(!U.c)U.c=tc||Math.max(1,Math.min(5,e.c));
  if(!U.foto||Math.ceil(U.foto/10)!==U.c)U.foto=U.c*10-9;
  hecho=U.c<=e.c;n=U.foto;o=foto(n,e);
  /* capítulos */
  $$('.albk50-cs button',alb).forEach(function(b,i){var c=i+1,a=abierta(e,c);b.disabled=!a;b.classList.toggle('on',c===U.c);b.classList.toggle('ya',c<=e.c);b.setAttribute('aria-pressed',c===U.c);$('.albk50-ca',b).hidden=a});
  $('.albk50-ct',alb).textContent=CAP[U.c-1];
  /* las diez fotos */
  h='';
  for(q=U.c*10-9;q<=U.c*10;q++){var z=foto(q,e),d=hecho?(guardada(e,q)?1:2):U.c===tc?U.d[q]||0:0;
    h+='<button type="button" data-n="'+q+'" class="'+(q===n?'on ':'')+(d===1?'gu':d===2?'se':'')+(t.m[q]?' ma':'')+'" title="Foto '+q+': '+esc(z.t)+(d?d===1?' (guardada)':' (sellada)':'')+'"><img src="'+z.img+'" alt="'+esc(z.t)+'" width="96" height="69"><span>'+q+'</span></button>'}
  $('.albk50-di',alb).innerHTML=h;
  $$('.albk50-di button',alb).forEach(function(b){b.onclick=function(){U.foto=+b.dataset.n;U.vuelta=0;pinta()}});
  /* la foto grande */
  var g=$('.albk50-fo',alb),dec=hecho?(guardada(e,n)?1:2):U.c===tc?U.d[n]||0:0;
  if(U.luz)U.l[n]=1;
  if($('.albk50-fr img',g).getAttribute('src')!==o.img){$('.albk50-gi',g).classList.add('ya');$('.albk50-fr img',g).src=o.img;void g.offsetWidth}
  $('.albk50-fr img',g).alt=o.frente;$('.albk50-lu',g).src=o.li;
  $('.albk50-gi',g).classList.toggle('vu',!!U.vuelta);setTimeout(function(){$('.albk50-gi',g).classList.remove('ya')},30);
  g.className='albk50-fo'+(dec===1?' gu':dec===2?' se':'')+(t.m[n]?' ma':'');
  $('.albk50-re p',g).innerHTML=conNombres(o.rev,e);$('.albk50-re',g).classList.toggle('sel',o.sello);
  $('.albk50-al',alb).classList.toggle('luz',!!U.luz);
  $('.albk50-no',alb).textContent='Foto '+n+': '+o.t;
  var vr=U.r[n]||hecho,vl=U.l[n]||hecho;
  $('.albk50-ve',alb).innerHTML=punto('mirar','De frente',o.frente)+punto('voltear','Por detrás',vr?'«'+conNombres(o.rev,e).replace('<br>','. ')+'» '+o.tinta:'<em>Toca «Voltear» para leerlo.</em>')+punto('lampara','Con la lámpara',vl?o.lam:'<em>Prende la lámpara para verlo.</em>')+pista(e,n,o,hecho);
  /* botones */
  var puede=U.c===tc&&+yo.session_logged_in,sal=salUsada(e),b=$$('.albk50-bo2 button',alb);
  $('[data-b="volver"]',alb).classList.toggle('on',!!U.vuelta);$('[data-b="luz"]',alb).classList.toggle('on',!!U.luz);$('[data-b="luz"] span',alb).textContent=U.luz?'Apagar la lámpara':'Prender la lámpara';
  $('[data-b="sal"]',alb).disabled=!puede||sal>=SAL||U.s[n]||n===50;$('[data-b="sal"] span',alb).textContent='Echar sal ('+(SAL-sal)+')';
  $('[data-b="guardar"]',alb).disabled=!puede;$('[data-b="sellar"]',alb).disabled=!puede;
  $('[data-b="guardar"]',alb).classList.toggle('on',dec===1);$('[data-b="sellar"]',alb).classList.toggle('on',dec===2);
  $('[data-b="antes"]',alb).disabled=n===U.c*10-9;$('[data-b="sigue"]',alb).disabled=n===U.c*10;
  /* cuánto llevas */
  var l=[];for(q=U.c*10-9;q<=U.c*10;q++)l.push(hecho?(guardada(e,q)?1:2):U.c===tc?U.d[q]||0:0);
  var gu=l.filter(function(x){return x===1}).length,se=l.filter(function(x){return x===2}).length;
  $('.albk50-ba',alb).innerHTML='<span><b>'+(gu+se)+'</b>de 10 revisadas</span><span><b>'+gu+'</b>en tu álbum</span><span><b>'+se+'</b>selladas</span><span><b>'+(SAL-sal)+'</b>de sal</span>';
  familia(e);turno(e,gu+se);registro();premiosOn(e);
}
function pista(e,n,o,hecho){
  var h='',c=Math.ceil(n/10);
  if(e.k==='z'||ver!==null)return n===50?punto('buena','La foto 50',D[49][7]):punto(o.f?'falsa':'buena',o.f?'Era falsa':'Era buena',o.f?D[n-1][7]:'Todo lo que sale en esta foto es verdad.');
  if(U.s[n]&&!hecho)h+=punto('sal','La sal dice',falsas(uid)[n]?'Es <b>falsa</b>.':'Es <b>buena</b>.');
  if(claro(uid,e,c)===n)h+=punto('claro','Recuerdo claro','Esta foto es <b>buena</b>.');
  if(campana(uid,e,c)===n)h+=punto('campana','La campana','El reverso '+(falsas(uid)[n]?'es <b>falso</b>.':'está <b>bien</b>.'));
  if(voz(uid,e,c)===n)h+=punto('voz','La voz del pasillo','Te pide guardar esta foto. Puede ser mentira.');
  return h;
}
function familia(e){
  $$('.albk50-fa [data-q]',alb).forEach(function(x){var i=+x.dataset.q,p=$('input',x),b=$('b',x);p.hidden=!!e.p;b.hidden=!e.p;if(e.p)b.textContent=e.n[i]||'Tu '+['abuela','abuelo','madre','padre','tío'][i];else if(document.activeElement!==p)p.value=U.n[i]||''});
  $('.albk50-fn',alb).hidden=!!e.p;
}
function traba(e){
  if(!+yo.session_logged_in)return'Conéctate para abrir el paquete.';
  if(e.k==='z')return'Ya cerraste tu álbum. Pide tus premios al final de la página.';
  if(ult&&ult.id===uid)return'El último mensaje es tuyo. Espera a que publique otro personaje.';
  if(e.d===hoy()&&e.h>=TOPE)return'Ya publicaste '+TOPE+' veces hoy. Puedes volver mañana.';
  return'';
}
function turno(e,listas){
  var t=$('.albk50-tu',alb),h=$('h3 span',t),q=$('.albk50-qu',t),b=$('[data-b="publica"]',t),no=traba(e),c=toca(e),s;
  t.classList.toggle('fin',e.k==='z');
  if(!e.p){h.textContent='Abre el paquete';q.innerHTML='<p>Arriba puedes escribir los nombres de tu familia. Si no quieres, déjalos vacíos.</p><p><em>Rolea cómo encuentras el paquete en tu puerta y cómo lo abres.</em></p>';$('span',b).textContent='Abrir el paquete'}
  else if(e.k==='z'){s=cuentas(uid,e);h.textContent=FIN[fin(s)][0];q.innerHTML='<p>'+FIN[fin(s)][2]+' Ahora puedes volver a mirar tu álbum: cada foto dice si era buena o falsa.</p>'+ganado(uid,e)}
  else if(!c){h.textContent='Cierra tu álbum';q.innerHTML='<p>Ya revisaste las 50 fotos.</p><p><em>Rolea qué haces con el álbum y cómo está tu casa esa noche.</em></p>';$('span',b).textContent='Cerrar mi álbum'}
  else{s=Object.keys(U.s).filter(function(n){return Math.ceil(n/10)===c});
    h.textContent='Capítulo '+c+' de 5';
    q.innerHTML='<p>'+(listas<10&&U.c===c?'Te faltan <b>'+plural(10-listas,'foto','fotos')+'</b> por guardar o sellar.':'Ya elegiste qué hacer con las 10 fotos.')+'</p><p><em>Rolea qué foto te asustó más y qué viste raro.</em> Puedes empezar así: «Oye, esto no estaba aquí».</p>'+s.map(function(n){return'<p>'+ico('sal')+'<em>Usaste sal. Rolea esto: '+PIDESAL[(+n+ +uid)%6].toLowerCase()+'.</em></p>'}).join('');
    $('span',b).textContent='Publicar el capítulo '+c}
  b.disabled=!!no||envia||!!c&&faltan(c)>0;$('[data-b="codigo"]',t).disabled=!+yo.session_logged_in||e.k==='z'||!!c&&faltan(c)>0;
  avisa(no||(c&&faltan(c)?'Revisa las 10 fotos del capítulo '+c+' para poder publicar.':''));
}
function faltan(c){var f=0,n;for(n=c*10-9;n<=c*10;n++)if(!U.d[n])f++;return f}
function avisa(s){var n=cuenta($('.albk50-tu textarea',alb).value);$('.albk50-av',alb).textContent=s||n+' de '+MIN+' palabras'}
function premiosOn(e){var g=premia(uid,e);$$('.albk50-pr li',alb).forEach(function(li){li.classList.toggle('on',g.indexOf(li)>-1)});$('.albk50-pide',alb).disabled=!g.length}

/* ---------- registro ---------- */
function fila(id){
  var g=gente[id],e=g.e,t=cuentas(id,e),p=staff()?premia(id,e).map(function(li){return $('b',li).textContent}):[];
  return'<li class="'+(e.k==='z'?'z':'')+'"><a'+(g.m?' href="/t'+tema+(g.g?'p'+g.g:'')+'-#'+g.m+'" title="Ver su último mensaje"':'')+'>'+esc(g.n)+'</a><span>'+e.c+'/5</span><span>'+t.g+'</span><span>'+t.i+'</span><span>'+t.l+'</span><em>'+(e.k==='z'?FIN[fin(t)][0]:e.c<5?'Mirando fotos':'Falta cerrar')+'</em>'+(staff()?'<small>'+ico('staff')+'Falsas de su álbum: '+Object.keys(falsas(id)).join(', ')+(p.length?'<br>Ganó: '+esc(p.join(', ')):'')+'</small>':'')+'</li>';
}
function registro(){
  var u=$('.albk50-au',alb),ids=Object.keys(gente),todos=u.classList.contains('todos'),mano=$$('.albk50-ma li:not(.ej) a',alb).map(function(b){return b.textContent.trim().toUpperCase()});
  ids=ids.filter(function(x){return mano.indexOf(gente[x].n.toUpperCase())<0}).sort(function(a,b){return gente[b].e.c-gente[a].e.c||gente[b].e.p-gente[a].e.p});
  if(!todos)ids=ids.filter(function(x){return x===uid});
  u.innerHTML=ids.length?ids.map(fila).join(''):'<li class="va">'+(todos?'Todavía no participa ningún personaje':'Todavía no abres tu paquete')+'</li>';
  $('.albk50-todos',alb).innerHTML=ico('todos')+(todos?'Ver solo el mío':'Ver a todos ('+Object.keys(gente).length+')');
}

/* ---------- publicar ---------- */
function ficha(e){
  var d=hoy(),c=toca(e),t,l=[],s=[],n,x=Object.keys(U.s).filter(function(n){return Math.ceil(n/10)===c});
  if(!e.p){e.k='a';e.n=U.n.map(function(x){return x.trim().slice(0,24)})}
  else if(c){for(n=c*10-9;n<=c*10;n++){if(U.d[n]===1){e.g[c-1]|=1<<((n-1)%10);l.push(n)}else s.push(n)}e.s=Math.min(SAL,salUsada(e));e.c=c;e.k='c'}
  else e.k='z';
  e.h=e.d===d?e.h+1:1;e.d=d;e.p=Math.floor(Date.now()/6e4);
  t=e.k==='a'?'<b>Abre el paquete</b>':e.k==='z'?'<b>Cierra su álbum</b>':'<b>Capítulo '+c+'</b> <b>Guardadas:</b> '+(l.join(', ')||'ninguna')+' <b>Selladas:</b> '+(s.join(', ')||'ninguna')+(x.length?' <b>Sal:</b> '+x.join(', '):'');
  return'<div class="albk50-j albk50-e-'+guarda(e)+Object.keys(gente).filter(function(x){return x!==uid}).map(function(x){return' albk50-u-'+x+'-'+cifra(gente[x].n)+'-'+gente[x].g+'-'+gente[x].m+'-'+guarda(gente[x].e)}).join('')+'">'+t+(e.k==='a'||e.k==='c'&&c<5?' [roll="Umbral"]1[/roll]':'')+'</div>';
}
function trae(u,o){return fetch(u,o).then(function(r){return r.text()}).then(function(t){return new DOMParser().parseFromString(t,'text/html')})}
function paginas(doc){return $$('a[href^="/t'+tema+'p"]',doc).map(function(a){return+(a.getAttribute('href').match(/^\/t\d+p(\d+)/)||[0,0])[1]})}
function pagina(){return+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1]}
function ultima(nueva){
  var aca=pagina(),max=Math.max.apply(0,[aca].concat(paginas(document)));
  if(max===aca&&!nueva)return Promise.resolve();
  return trae('/t'+tema+(max?'p'+max:'')+'-').then(function(d){var m=Math.max.apply(0,[max].concat(paginas(d)));if(m===max)return d;max=m;return trae('/t'+tema+'p'+m+'-')}).then(function(d){ult=null;revisa(d,max)});
}
function publica(){
  var t=$('.albk50-tu textarea',alb),rol=t.value.trim(),antes=guarda(mio());
  if(cuenta(rol)<MIN){avisa('Te faltan '+plural(MIN-cuenta(rol),'palabra','palabras')+'.');t.focus();return}
  envia=1;$('[data-b="publica"]',alb).disabled=true;avisa('Publicando…');
  ultima(true).then(function(){
    var e=mio(),no=traba(e);
    if(no||guarda(e)!==antes){envia=0;pinta();if(!no)avisa('Tu álbum cambió. Revísalo antes de publicar.');return}
    var txt=rol+'\n\n'+ficha(e);
    return trae('/post?t='+tema+'&mode=reply').then(function(p){
      var f=($('textarea[name=message]',p)||{}).form;if(!f)throw 0;
      var fd=new FormData(f);fd.set('message',txt);fd.set('post','Enviar');fd.delete('preview');fd.delete('draft');
      return trae(f.getAttribute('action')||'/post',{method:'POST',body:fd})
    }).then(function(p){
      var a=$('a[href^="/t'+tema+'"][href*="#"]',p);if(!a)throw 0;
      try{localStorage.removeItem(LLAVE)}catch(x){}
      t.value='';var u=a.getAttribute('href');location.href=u;if(u.split('#')[0]===location.pathname)location.reload();
    });
  }).catch(function(){envia=0;pinta();avisa('No se pudo publicar. Tu rol sigue aquí. Espera un momento y prueba otra vez, o usa «Generar código»')});
}
function copia(b){
  var t=$('.albk50-c1',alb),s=b.innerHTML,ok=function(){b.textContent='Copiado';setTimeout(function(){b.innerHTML=s},1800)};
  t.value=($('.albk50-tu textarea',alb).value.trim()||'Escribe aquí tu rol, con 50 palabras o más.')+'\n\n'+ficha(mio());
  if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(ok,function(){t.select();document.execCommand('copy');ok()});else{t.select();document.execCommand('copy');ok()}
}
function pide(){
  var e=mio(),t=cuentas(uid,e),l=premia(uid,e).map(function(li){return $('b',li).textContent}),q=$('#quickreply textarea[name=message]')||$('form textarea[name=message]'),i=null,
  txt='<div class="albk50-fin"><b>Pido mis premios</b> '+l.join(', ')+'<br><b>Cómo terminé</b> '+FIN[fin(t)][0]+', con '+plural(t.i,'intruso','intrusos')+' y '+plural(t.l,'recuerdo perdido','recuerdos perdidos')+'</div>';
  if(!q)return;try{i=jQuery(q).sceditor('instance')}catch(x){}
  if(i&&i.val)i.val(txt);else q.value=txt;
  (q.closest('form')||q).scrollIntoView({behavior:'smooth',block:'center'});
  $('.albk50-pav',alb).textContent='Ya está escrito en tu respuesta, más abajo. Revísalo y envíalo.';
}

/* ---------- arranque ---------- */
var HACE={
  volver:function(){U.vuelta=!U.vuelta;U.r[U.foto]=1},
  luz:function(){U.luz=!U.luz},
  sal:function(){U.s[U.foto]=1},
  guardar:function(){U.d[U.foto]=U.d[U.foto]===1?0:1},
  sellar:function(){U.d[U.foto]=U.d[U.foto]===2?0:2},
  antes:function(){U.foto--;U.vuelta=0},
  sigue:function(){U.foto++;U.vuelta=0},
  buena:function(){ver=ver===0?null:0},
  falsa:function(){ver=ver===1?null:1}
};
function empieza(){
  alb=$('.albk50');if(!alb||!tema)return;
  IMG=alb.dataset.img;LLAVE='album50-'+tema+'-'+uid;trae0();
  revisa(document,pagina()).forEach(function(r){if(r.e)tarjeta(r);else if(r.j)r.j.classList.add('ya')});
  $$('.albk50-cs button',alb).forEach(function(b,i){b.onclick=function(){U.c=i+1;U.foto=i*10+1;U.vuelta=0;pinta()}});
  $$('[data-b]',alb).forEach(function(b){var k=b.dataset.b;b.onclick=k==='publica'?publica:k==='codigo'?function(){copia(b)}:function(){HACE[k]();pinta();recuerda()}});
  $('.albk50-fo',alb).onclick=function(){HACE.volver();pinta()};
  $('.albk50-st',alb).hidden=!staff();
  $$('.albk50-fa input',alb).forEach(function(p){p.oninput=function(){U.n[+p.closest('[data-q]').dataset.q]=p.value;recuerda()}});
  $('.albk50-tu textarea',alb).oninput=function(){avisa(traba(mio()));recuerda()};
  $('.albk50-pide',alb).onclick=pide;
  $('.albk50-todos',alb).onclick=function(){$('.albk50-au',alb).classList.toggle('todos');registro()};
  pinta();ultima().then(pinta,function(){});
}
window.albumPrueba={falsas:falsas,cuentas:cuentas,fin:fin,nuevo:nuevo,tira:tira,voz:voz,claro:claro,campana:campana,vozBien:vozBien,abre:abre,guarda:guarda,img:img,D:D};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empieza);else empieza();
})();
