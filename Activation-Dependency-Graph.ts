// Activation-Dependency-Graph.ts
// Beast System 3.0 — Activation Dependency Graph Organ

export class ActivationDependencyGraph {
  constructor() {
    this.graph = new Map();
  }

  // Register a module and its dependencies
  register(moduleName, dependencies = []) {
    this.graph.set(moduleName, dependencies);
  }

  // Resolve activation order using topological sorting
  resolveActivationOrder() {
    const visited = new Set();
    const order = [];

    const visit = (module) => {
      if (visited.has(module)) return;
      visited.add(module);

      const deps = this.graph.get(module) || [];
      for (const dep of deps) visit(dep);

      order.push(module);
    };

    for (const module of this.graph.keys()) {
      visit(module);
    }

    return order;
  }

  // Check if all dependencies are satisfied
  validateDependencies() {
    const errors = [];

    for (const [module, deps] of this.graph.entries()) {
      for (const dep of deps) {
        if (!this.graph.has(dep)) {
          errors.push(`Missing dependency: ${module} depends on ${dep}`);
        }
      }
    }

    return errors;
  }

  // Generate activation plan
  generateActivationPlan() {
    const errors = this.validateDependencies();
    if (errors.length > 0) return { errors };

    const order = this.resolveActivationOrder();
    return { order };
  }
}
