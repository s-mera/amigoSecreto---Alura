# 🎁 Amigo Secreto

Una aplicación web sencilla y elegante para organizar intercambios de regalos de amigo secreto. Desarrollada con HTML, CSS y JavaScript vanilla.

## 📋 Descripción

Esta aplicación permite a los usuarios agregar nombres de amigos a una lista y realizar un sorteo aleatorio para asignar el "amigo secreto". Es perfecta para organizar intercambios de regalos en familias, grupos de amigos, oficinas o cualquier evento especial.

## ✨ Características

- **Agregar participantes**: Añade nombres a la lista de participantes
- **Validación de datos**: Previene nombres duplicados y campos vacíos
- **Sorteo aleatorio**: Selecciona un amigo secreto de forma aleatoria
- **Interfaz intuitiva**: Diseño moderno y fácil de usar
- **Responsive**: Funciona perfectamente en dispositivos móviles y desktop
- **Personalizable**: Soporte para imagen de fondo personalizada
- **Reinicio rápido**: Botón para limpiar todo y empezar de nuevo

## 🚀 Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere servidor web (funciona con archivos locales)

### Instalación

1. **Clona o descarga el proyecto**
   ```bash
   git clone [URL-del-repositorio]
   ```
   O descarga los archivos directamente.

2. **Estructura de archivos**
   ```
   amigo-secreto/
   ├── index.html
   ├── styles.css
   ├── app.js
   ├── background.jpg (opcional)
   └── README.md
   ```

3. **Ejecutar la aplicación**
   - Abre el archivo `index.html` en tu navegador web
   - No necesitas instalar dependencias adicionales

## 🎨 Personalización

### Cambiar imagen de fondo

1. Coloca tu imagen en la carpeta del proyecto
2. Edita el archivo `styles.css` en la línea:
   ```css
   body.custom-background {
       background-image: url('tu-imagen.jpg'); /* Cambia por tu imagen */
   }
   ```

### Recomendaciones para la imagen:
- **Formato**: JPG, PNG o WebP
- **Resolución**: Mínimo 1920x1080px
- **Estilo**: Imágenes con colores suaves funcionan mejor

## 📖 Cómo usar

1. **Agregar participantes**:
   - Escribe el nombre en el campo de texto
   - Haz clic en "Añadir" o presiona Enter
   - El nombre aparecerá en la lista

2. **Realizar sorteo**:
   - Agrega al menos un participante
   - Haz clic en "Sortear Amigo"
   - El resultado aparecerá en pantalla

3. **Reiniciar**:
   - Haz clic en "Reiniciar" para limpiar todo
   - Esto borrará la lista y los resultados

## 🛠️ Tecnologías utilizadas

- **HTML5**: Estructura y semántica
- **CSS3**: Estilos, animaciones y diseño responsive
- **JavaScript ES6**: Lógica de la aplicación y manipulación del DOM

## 📱 Características técnicas

- **Responsive Design**: Se adapta a diferentes tamaños de pantalla
- **Validación en tiempo real**: Previene errores del usuario
- **Efectos visuales**: Gradientes, sombras y animaciones suaves
- **Accesibilidad**: Estructura semántica y navegación por teclado
- **Performance**: Código optimizado sin dependencias externas

## 🎯 Funcionalidades principales

### Validaciones implementadas:
- ✅ Nombres no pueden estar vacíos
- ✅ No se permiten nombres duplicados  
- ✅ Se requiere al menos un participante para sortear

### Características de UX/UI:
- ✅ Mensajes de error claros y amigables
- ✅ Animaciones suaves en botones
- ✅ Diseño moderno con efectos de cristal
- ✅ Soporte para dispositivos móviles

## 🤝 Contribuir

Si quieres contribuir al proyecto:

1. Haz un fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Haz commit de tus cambios (`git commit -am 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Puedes usarlo libremente para proyectos personales o comerciales.

## 👨‍💻 Autor

Proyecto desarrollado como parte del reto de programación Oracle ONE + Alura.

## 🎉 ¡Disfruta organizando tu intercambio de regalos!

¿Encontraste algún bug o tienes una sugerencia? ¡No dudes en abrir un issue o contactarme!