# Guía de Contribución - HPV Vacunación App

¡Gracias por tu interés en contribuir a la aplicación HPV Vacunación! Esta guía te ayudará a empezar.

## 🚀 Cómo Contribuir

### 1. Fork y Clone
```bash
git clone https://github.com/tu-usuario/hpv-vacunacion-app.git
cd hpv-vacunacion-app
```

### 2. Instalar Dependencias
```bash
npm install
cd ios && pod install && cd .. # Solo para iOS
```

### 3. Crear una Rama
```bash
git checkout -b feature/nueva-caracteristica
```

### 4. Hacer Cambios
- Sigue las convenciones de código existentes
- Agrega comentarios cuando sea necesario
- Mantén la funcionalidad existente

### 5. Probar los Cambios
```bash
npm run android # o npm run ios
```

### 6. Commit y Push
```bash
git add .
git commit -m "feat: descripción clara del cambio"
git push origin feature/nueva-caracteristica
```

### 7. Crear Pull Request
- Describe claramente los cambios realizados
- Incluye capturas de pantalla si es relevante
- Menciona cualquier issue relacionado

## 📋 Tipos de Contribuciones

### Contenido Educativo
- Agregar nueva información sobre HPV
- Mejorar explicaciones existentes
- Traducir contenido a otros idiomas
- Actualizar datos médicos

### Centros de Vacunación
- Agregar nuevos centros médicos
- Actualizar información de centros existentes
- Verificar datos de contacto y horarios
- Expandir cobertura geográfica

### Funcionalidades Técnicas
- Mejorar la interfaz de usuario
- Optimizar rendimiento
- Agregar nuevas características
- Corregir bugs

### Documentación
- Mejorar el README
- Agregar guías de usuario
- Documentar APIs
- Crear tutoriales

## 🎨 Estándares de Código

### Estructura de Archivos
```
src/
├── components/     # Componentes reutilizables
├── screens/       # Pantallas principales
├── services/      # Servicios y APIs
├── utils/         # Utilidades y helpers
├── data/          # Datos estáticos
└── assets/        # Recursos multimedia
```

### Convenciones de Nomenclatura
- **Componentes**: PascalCase (`CentroCard.js`)
- **Archivos**: camelCase (`locationUtils.js`)
- **Variables**: camelCase (`ubicacionUsuario`)
- **Constantes**: UPPER_SNAKE_CASE (`GOOGLE_MAPS_API_KEY`)

### Estilo de Código
- Usar comillas simples para strings
- Punto y coma al final de las declaraciones
- Indentación de 2 espacios
- Nombres descriptivos para variables y funciones

## 🏥 Contenido Médico

### Fuentes Confiables
- Organización Mundial de la Salud (OMS)
- Centros para el Control de Enfermedades (CDC)
- Ministerio de Salud de Argentina
- Sociedades médicas reconocidas

### Verificación de Información
- Toda información médica debe estar respaldada por fuentes oficiales
- Incluir enlaces a fuentes cuando sea posible
- Revisar regularmente para mantener actualizada la información
- Evitar dar consejos médicos específicos

## 🗺️ Datos de Centros de Vacunación

### Información Requerida
```javascript
{
  nombre: 'Nombre completo del centro',
  direccion: 'Dirección completa con ciudad',
  telefono: '+54 11 1234-5678',
  coordenadas: {
    latitude: -34.6037,
    longitude: -58.3816,
  },
  horarios: 'Lun-Vie: 8:00-18:00',
  servicios: ['Vacuna HPV', 'Otros servicios'],
  tipoVacuna: ['Gardasil 9', 'Cervarix'],
  edadMinima: 9,
  edadMaxima: 45,
}
```

### Verificación de Datos
- Confirmar que el centro ofrece vacunas HPV
- Verificar horarios de atención actualizados
- Comprobar números de teléfono
- Validar coordenadas GPS

## 🐛 Reportar Bugs

### Información a Incluir
- Descripción clara del problema
- Pasos para reproducir el bug
- Comportamiento esperado vs actual
- Capturas de pantalla o videos
- Información del dispositivo y versión de la app

### Template de Issue
```markdown
**Descripción del Bug**
Descripción clara y concisa del problema.

**Pasos para Reproducir**
1. Ir a '...'
2. Hacer clic en '...'
3. Ver error

**Comportamiento Esperado**
Lo que debería pasar.

**Capturas de Pantalla**
Si aplica, agregar capturas.

**Información del Dispositivo**
- OS: [ej. iOS 15.0, Android 11]
- Dispositivo: [ej. iPhone 12, Samsung Galaxy S21]
- Versión de la App: [ej. 1.0.0]
```

## 🌟 Sugerir Mejoras

### Ideas Bienvenidas
- Nuevas funcionalidades
- Mejoras de UX/UI
- Optimizaciones de rendimiento
- Integraciones con servicios externos
- Características de accesibilidad

### Proceso de Sugerencia
1. Revisar issues existentes para evitar duplicados
2. Crear un nuevo issue con etiqueta "enhancement"
3. Describir claramente la mejora propuesta
4. Explicar el beneficio para los usuarios
5. Incluir mockups o ejemplos si es posible

## 📱 Testing

### Pruebas Manuales
- Probar en diferentes dispositivos y tamaños de pantalla
- Verificar funcionalidad en iOS y Android
- Probar con diferentes versiones del sistema operativo
- Validar accesibilidad

### Casos de Prueba Importantes
- Búsqueda de centros de vacunación
- Funcionalidad del mapa y geolocalización
- Programación de recordatorios
- Navegación entre pantallas
- Contenido educativo interactivo

## 🤝 Código de Conducta

### Nuestros Valores
- Respeto mutuo y profesionalismo
- Inclusión y diversidad
- Colaboración constructiva
- Enfoque en el beneficio de la salud pública

### Comportamiento Esperado
- Usar lenguaje inclusivo y respetuoso
- Aceptar críticas constructivas
- Enfocarse en lo mejor para la comunidad
- Mostrar empatía hacia otros colaboradores

## 📞 Contacto

- **Issues**: [GitHub Issues](https://github.com/tu-usuario/hpv-vacunacion-app/issues)
- **Discusiones**: [GitHub Discussions](https://github.com/tu-usuario/hpv-vacunacion-app/discussions)
- **Email**: contribuciones@hpvapp.com

---

¡Gracias por ayudar a mejorar el acceso a la información y servicios de vacunación HPV! 🙏