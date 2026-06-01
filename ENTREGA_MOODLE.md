# Entrega - Tema 2.4 Persistencia local y Offline-First

## 1) Respuestas a preguntas de análisis

**11. ¿Qué es la persistencia de datos local?**  
Es guardar información en el dispositivo para que no se pierda al cerrar la aplicación.

**12. ¿Qué diferencia existe entre useState y AsyncStorage?**  
`useState` guarda datos temporalmente en memoria mientras la app está abierta. `AsyncStorage` guarda datos de forma persistente para recuperarlos luego.

**13. ¿Por qué se usa JSON.stringify() antes de guardar los datos?**  
Porque AsyncStorage guarda valores como texto, y `JSON.stringify()` convierte arreglos/objetos a texto.

**14. ¿Para qué sirve JSON.parse()?**  
Para convertir el texto guardado nuevamente en arreglo u objeto utilizable en JavaScript.

**15. ¿Qué significa que una aplicación sea offline-first?**  
Que está diseñada para funcionar primero sin internet y sincronizar después cuando haya conexión.

**16. ¿Qué datos de su proyecto final podrían guardarse localmente?**  
Borradores, formularios incompletos, preferencias del usuario, caché de listas y notas temporales.

**17. ¿Qué datos deberían sincronizarse con un servidor?**  
Datos oficiales compartidos entre usuarios, historial central, autenticación y registros que necesiten respaldo global.

**18. ¿Qué problemas podría tener una aplicación que depende totalmente de internet?**  
No funciona sin señal, mala experiencia de usuario, pérdida de productividad y fallos al enviar/consultar datos.

---

## 2) Mejora adicional implementada

Se implementaron **3 mejoras**:

1. **Confirmación antes de eliminar** (Alert con botones Cancelar/Eliminar).  
2. **Búsqueda de notas** por texto.  
3. **Contador de notas** pendientes y sincronizadas.

Estas mejoras mejoran la experiencia de usuario y facilitan el control del estado offline/sincronizado.

---

## 3) Checklist de evidencias para Moodle

- [ ] Captura de pantalla de la aplicación funcionando.  
- [ ] Captura con al menos una nota registrada.  
- [ ] Captura con nota en estado **Pendiente**.  
- [ ] Captura con nota en estado **Sincronizada**.  
- [ ] Archivo de código fuente (`App.js`).  
- [x] Respuestas a preguntas de análisis (en este documento).  
- [x] Explicación breve de mejora adicional (en este documento).

---

## 4) Archivos principales del proyecto

- `src/app/index.tsx` → Pantalla principal funcional (proyecto Expo Router).  
- `App.js` → Versión equivalente en formato solicitado para entregar en Moodle.
