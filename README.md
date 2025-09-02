# HPV Vacunación App 💉

Una aplicación móvil React Native que ayuda a padres y adolescentes a encontrar centros de vacunación HPV cercanos y proporciona información educativa sobre la vacuna HPV.

## 🚀 Características

- **Mapa de Centros**: Encuentra centros de vacunación HPV cercanos usando geolocalización
- **Información Educativa**: Contenido completo sobre HPV para padres y adolescentes
- **Recordatorios**: Notificaciones para citas de vacunación
- **Chatbot**: Asistente virtual para responder preguntas sobre HPV
- **Interfaz en Español**: Completamente localizada para usuarios hispanohablantes

## 📱 Pantallas Principales

1. **Mapa** - Localiza centros de vacunación cercanos
2. **Educación** - Información sobre HPV y vacunas
3. **Recordatorios** - Gestión de citas y notificaciones
4. **Chatbot** - Asistente virtual para consultas

## 🛠️ Instalación

### Prerrequisitos
- Node.js (v16 o superior)
- React Native CLI
- Android Studio (para Android)
- Xcode (para iOS)

### Pasos de instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/hpv-vacunacion-app.git
cd hpv-vacunacion-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Para iOS, instala los pods:
```bash
cd ios && pod install && cd ..
```

4. Ejecuta la aplicación:

Para Android:
```bash
npm run android
```

Para iOS:
```bash
npm run ios
```

## 🏗️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
├── screens/            # Pantallas de la aplicación
├── navigation/         # Configuración de navegación
├── services/           # Servicios API y datos
├── utils/              # Utilidades y helpers
├── data/               # Datos estáticos (centros, contenido educativo)
└── assets/             # Imágenes e iconos
```

## 🔧 Configuración

### Permisos requeridos

La aplicación requiere los siguientes permisos:

- **Ubicación**: Para encontrar centros cercanos
- **Notificaciones**: Para recordatorios de citas

### Variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```
GOOGLE_MAPS_API_KEY=tu_api_key_aqui
CHATBOT_API_URL=https://api.tu-chatbot.com
```

## 📊 Datos de Centros de Vacunación

Los centros de vacunación están almacenados en `src/data/centrosVacunacion.js` y incluyen:

- Nombre del centro
- Dirección completa
- Coordenadas GPS
- Teléfono de contacto
- Horarios de atención
- Servicios disponibles

## 🎨 Personalización

### Colores del tema
Los colores principales se definen en `src/utils/colors.js`:

- Primario: #2E86AB (Azul médico)
- Secundario: #A23B72 (Rosa HPV awareness)
- Éxito: #F18F01 (Naranja cálido)
- Fondo: #F5F5F5 (Gris claro)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🏥 Información Médica

Esta aplicación proporciona información educativa y no reemplaza el consejo médico profesional. Siempre consulta con un profesional de la salud para decisiones médicas.

## 📞 Soporte

Para soporte técnico o preguntas sobre la aplicación:
- Email: soporte@hpvapp.com
- Issues: [GitHub Issues](https://github.com/tu-usuario/hpv-vacunacion-app/issues)

---

Desarrollado con ❤️ para mejorar la salud pública y el acceso a la vacunación HPV.