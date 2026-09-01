# An interactive Vue 3 configurator with complex business logic and nested JSON processing.

### Key Features
* **Interactive Configurator:** Processes complex JSON data, executing heavy business logic including dependency handling, conditional validation, and dynamic price calculation based on multi-level structures.
* **Performance Optimization:** Utilizes fine-grained reactivity and memoization strategies to prevent UI freezes when rendering heavily interconnected configuration parameters.
* **Client-Side Persistence:** Integrates synchronization between LocalStorage and Pinia, allowing users to store, manage, and modify their configurations across sessions.
* **Cart Logic:** Implements a robust cart management module supporting real-time price recalculation, cart item editing, and state serialization for the checkout pipeline.

### Tech Stack
* **Framework:** Vue 3 (Composition API)
* **Language:** TypeScript
* **Build Tool:** Vite
* **State Management:** Pinia
* **Routing:** Vue Router
* **Styling:** SCSS
* **Testing:** Vitest
