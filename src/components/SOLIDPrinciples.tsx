import { useState } from "react";
import { ChevronRight } from "lucide-react";
import "./SOLIDPrinciples.css";
import CodeComparison from "./CodeComparison";

type Principle = "S" | "O" | "L" | "I" | "D";

export default function SOLIDPrinciples() {
  const [activePrinciple, setActivePrinciple] = useState<Principle>("S");

  const principles = [
    {
      id: "S" as Principle,
      name: "Single Responsibility",
      title: "Responsabilidad Única",
      description:
        "Una clase debe tener una sola razón para cambiar. Cada módulo o clase debe tener responsabilidad sobre una única parte de la funcionalidad. Este principio reduce el acoplamiento y aumenta la cohesión, haciendo que el código sea más fácil de entender, mantener y testear.",
      benefits: [
        "✅ Más fácil de entender: cada clase tiene un propósito claro",
        "✅ Más fácil de mantener: los cambios están aislados",
        "✅ Más fácil de testear: tests más pequeños y específicos",
        "✅ Reduce el acoplamiento entre componentes",
      ],
      bad: `// ❌ MAL: La clase hace demasiado
class User {
  constructor(
    public name: string,
    public email: string
  ) {}

  // Responsabilidad 1: Validación
  validateEmail(): boolean {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(this.email)
  }

  // Responsabilidad 2: Persistencia
  save(): void {
    // Guardar en base de datos
    console.log('Saving to database...')
  }

  // Responsabilidad 3: Notificaciones
  sendWelcomeEmail(): void {
    console.log(\`Sending email to \${this.email}\`)
  }
}`,
      good: `// ✅ BIEN: Separación de responsabilidades
class User {
  constructor(
    public name: string,
    public email: string
  ) {}
}

class EmailValidator {
  validate(email: string): boolean {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)
  }
}

class UserRepository {
  save(user: User): void {
    console.log('Saving to database...')
  }
}

class EmailService {
  sendWelcomeEmail(user: User): void {
    console.log(\`Sending email to \${user.email}\`)
  }
}`,
    },
    {
      id: "O" as Principle,
      name: "Open/Closed",
      title: "Abierto/Cerrado",
      description:
        "Las entidades de software deben estar abiertas para extensión, pero cerradas para modificación. Deberías poder agregar nuevas funcionalidades sin modificar el código existente que ya funciona. Esto se logra mediante abstracciones, interfaces y polimorfismo.",
      benefits: [
        "✅ Código más estable: no modificas lo que ya funciona",
        "✅ Menos bugs: los cambios no afectan código existente",
        "✅ Fácil agregar features: extensión sin modificación",
        "✅ Código más flexible y adaptable a cambios",
      ],
      bad: `// ❌ MAL: Necesitas modificar la clase para agregar nuevos tipos
class PaymentProcessor {
  processPayment(amount: number, type: string): void {
    if (type === 'creditCard') {
      console.log(\`Processing \${amount} with Credit Card\`)
      // Lógica de tarjeta de crédito
    } else if (type === 'paypal') {
      console.log(\`Processing \${amount} with PayPal\`)
      // Lógica de PayPal
    } else if (type === 'bitcoin') {
      console.log(\`Processing \${amount} with Bitcoin\`)
      // Lógica de Bitcoin
    }
    // ¿Agregar más métodos de pago? Modificar esta clase
  }
}`,
      good: `// ✅ BIEN: Extensible sin modificar código existente
interface PaymentMethod {
  process(amount: number): void
}

class CreditCardPayment implements PaymentMethod {
  process(amount: number): void {
    console.log(\`Processing \${amount} with Credit Card\`)
  }
}

class PayPalPayment implements PaymentMethod {
  process(amount: number): void {
    console.log(\`Processing \${amount} with PayPal\`)
  }
}

class BitcoinPayment implements PaymentMethod {
  process(amount: number): void {
    console.log(\`Processing \${amount} with Bitcoin\`)
  }
}

class PaymentProcessor {
  processPayment(amount: number, method: PaymentMethod): void {
    method.process(amount)
  }
}`,
    },
    {
      id: "L" as Principle,
      name: "Liskov Substitution",
      title: "Sustitución de Liskov",
      description:
        "Los objetos de una clase derivada deben poder reemplazar objetos de la clase base sin alterar el correcto funcionamiento del programa. Si una clase B hereda de A, deberías poder usar B en cualquier lugar donde uses A sin romper la funcionalidad. Las subclases deben cumplir el contrato de la clase base.",
      benefits: [
        "✅ Herencia correcta: las subclases se comportan como esperamos",
        "✅ Polimorfismo confiable: puedes intercambiar implementaciones",
        "✅ Código más predecible y menos sorpresas",
        "✅ Jerarquías de clases bien diseñadas",
      ],
      bad: `// ❌ MAL: Square viola el principio LSP
class Rectangle {
  constructor(
    protected width: number,
    protected height: number
  ) {}

  setWidth(width: number): void {
    this.width = width
  }

  setHeight(height: number): void {
    this.height = height
  }

  getArea(): number {
    return this.width * this.height
  }
}

class Square extends Rectangle {
  setWidth(width: number): void {
    this.width = width
    this.height = width // Comportamiento inesperado
  }

  setHeight(height: number): void {
    this.width = height // Comportamiento inesperado
    this.height = height
  }
}

// Problema:
// const rect: Rectangle = new Square(5, 5)
// rect.setWidth(10)
// rect.setHeight(5)
// rect.getArea() // Esperado: 50, Real: 25`,
      good: `// ✅ BIEN: Diseño correcto de jerarquía
interface Shape {
  getArea(): number
}

class Rectangle implements Shape {
  constructor(
    private width: number,
    private height: number
  ) {}

  setWidth(width: number): void {
    this.width = width
  }

  setHeight(height: number): void {
    this.height = height
  }

  getArea(): number {
    return this.width * this.height
  }
}

class Square implements Shape {
  constructor(private side: number) {}

  setSide(side: number): void {
    this.side = side
  }

  getArea(): number {
    return this.side * this.side
  }
}`,
    },
    {
      id: "I" as Principle,
      name: "Interface Segregation",
      title: "Segregación de Interfaces",
      description:
        "Los clientes no deberían estar obligados a depender de interfaces que no usan. Es mejor tener muchas interfaces pequeñas y específicas que una interfaz grande y general. Cada interfaz debe representar un rol o capacidad específica.",
      benefits: [
        "✅ Interfaces más cohesivas y específicas",
        "✅ Clases más pequeñas y enfocadas",
        "✅ Menos dependencias innecesarias",
        "✅ Mayor flexibilidad al implementar",
      ],
      bad: `// ❌ MAL: Interfaz demasiado grande
interface Worker {
  work(): void
  eat(): void
  sleep(): void
}

class HumanWorker implements Worker {
  work(): void {
    console.log('Working...')
  }

  eat(): void {
    console.log('Eating lunch...')
  }

  sleep(): void {
    console.log('Sleeping...')
  }
}

class RobotWorker implements Worker {
  work(): void {
    console.log('Working...')
  }

  eat(): void {
    // Los robots no comen
    throw new Error('Robots do not eat')
  }

  sleep(): void {
    // Los robots no duermen
    throw new Error('Robots do not sleep')
  }
}`,
      good: `// ✅ BIEN: Interfaces específicas y segregadas
interface Workable {
  work(): void
}

interface Eatable {
  eat(): void
}

interface Sleepable {
  sleep(): void
}

class HumanWorker implements Workable, Eatable, Sleepable {
  work(): void {
    console.log('Working...')
  }

  eat(): void {
    console.log('Eating lunch...')
  }

  sleep(): void {
    console.log('Sleeping...')
  }
}

class RobotWorker implements Workable {
  work(): void {
    console.log('Working 24/7...')
  }
}`,
    },
    {
      id: "D" as Principle,
      name: "Dependency Inversion",
      title: "Inversión de Dependencias",
      description:
        "Los módulos de alto nivel no deben depender de módulos de bajo nivel. Ambos deben depender de abstracciones. Las abstracciones no deben depender de detalles, los detalles deben depender de abstracciones. Esto invierte la dirección tradicional de dependencias.",
      benefits: [
        "✅ Bajo acoplamiento: cambios aislados",
        "✅ Alta testabilidad: fácil crear mocks",
        "✅ Flexibilidad: intercambiar implementaciones",
        "✅ Código más mantenible y escalable",
      ],
      bad: `// ❌ MAL: Alto acoplamiento con implementación concreta
class MySQLDatabase {
  save(data: string): void {
    console.log(\`Saving \${data} to MySQL\`)
  }
}

class UserService {
  private database: MySQLDatabase

  constructor() {
    this.database = new MySQLDatabase()
  }

  saveUser(user: string): void {
    // Acoplado directamente a MySQL
    this.database.save(user)
  }
}

// ¿Cambiar a PostgreSQL? ¡Hay que modificar UserService!`,
      good: `// ✅ BIEN: Dependencia de abstracción
interface Database {
  save(data: string): void
}

class MySQLDatabase implements Database {
  save(data: string): void {
    console.log(\`Saving \${data} to MySQL\`)
  }
}

class PostgreSQLDatabase implements Database {
  save(data: string): void {
    console.log(\`Saving \${data} to PostgreSQL\`)
  }
}

class UserService {
  constructor(private database: Database) {}

  saveUser(user: string): void {
    this.database.save(user)
  }
}

// Fácil cambiar la implementación
const service = new UserService(new PostgreSQLDatabase())`,
    },
  ];

  const current = principles.find((p) => p.id === activePrinciple)!;

  return (
    <div className="solid-principles">
      <div className="solid-header">
        <h1>Principios SOLID</h1>
        <p className="solid-subtitle">
          Cinco principios fundamentales de diseño orientado a objetos que nos ayudan a escribir código más mantenible,
          flexible y escalable.
        </p>
      </div>

      <div className="solid-nav">
        {principles.map((principle) => (
          <button
            key={principle.id}
            className={`solid-button ${activePrinciple === principle.id ? "active" : ""}`}
            onClick={() => setActivePrinciple(principle.id)}
          >
            <span className="solid-letter">{principle.id}</span>
            <div className="solid-button-text">
              <div className="solid-button-name">{principle.name}</div>
              <div className="solid-button-title">{principle.title}</div>
            </div>
            <ChevronRight size={20} />
          </button>
        ))}
      </div>

      <div className="solid-content">
        <div className="principle-header">
          <div className="principle-badge">{current.id}</div>
          <div>
            <h2>{current.name}</h2>
            <h3>{current.title}</h3>
          </div>
        </div>

        <div className="principle-description">
          <p>{current.description}</p>
        </div>

        {current.benefits && (
          <div className="principle-benefits">
            <h3>💡 Beneficios:</h3>
            <ul>
              {current.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>
        )}

        <CodeComparison
          badCode={current.bad}
          goodCode={current.good}
          badLabel="Violando el principio"
          goodLabel="Aplicando el principio"
        />
      </div>
    </div>
  );
}
