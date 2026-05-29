form
A modular, highly reusable React form component library utilizing CSS Modules for scoped, conflict-free styling. This project focuses on a "Logic-First" approach, decoupling form state management from UI presentation.

 Highlights
Scoped Styling: Powered by *.module.css to ensure zero style leakage across your application.

Controlled Components: Built with React’s useState and useCallback hooks for predictable data flow.

Highly Extensible: Designed to be wrapped around any input type (text, select, checkbox).

Performance: Optimized to prevent unnecessary re-renders during keyboard events.

 Architecture
The project follows a strict separation of concerns:

State Management: Handled via custom hooks.

Styles: Encapsulated within local CSS modules.

Validation: Integrated schema-based logic.