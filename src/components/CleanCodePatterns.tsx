import { useState } from "react";
import { BookOpen, FileCode, Package, Sparkles, AlertTriangle, Hash } from "lucide-react";
import "./CleanCodePatterns.css";
import CodeComparison from "./CodeComparison";

type Pattern = "naming" | "functions" | "dry" | "comments" | "error" | "magic";

export default function CleanCodePatterns() {
  const [activePattern, setActivePattern] = useState<Pattern>("naming");

  const patterns = [
    {
      id: "naming" as Pattern,
      icon: BookOpen,
      title: "Nombres Significativos",
      description: "Los nombres deben revelar la intención y hacer que el código sea autoexplicativo.",
      points: [
        "Usa nombres pronunciables y buscables",
        "Evita abreviaturas ambiguas",
        "Los nombres de funciones deben ser verbos",
        "Los nombres de clases deben ser sustantivos",
      ],
      bad: `// ❌ MAL: Nombres poco claros
const d = new Date()
const x = users.filter(u => u.a > 18)

function calc(a: number, b: number): number {
  return a * b * 0.19
}

class Data {
  constructor(public n: string, public v: number) {}
}

// ¿Qué hace esto?
const res = x.map(u => ({
  ...u,
  t: calc(u.s, u.q)
}))`,
      good: `// ✅ BIEN: Nombres descriptivos y claros
const currentDate = new Date()
const adultUsers = users.filter(user => user.age > 18)

function calculateTaxAmount(
  unitPrice: number,
  quantity: number
): number {
  const TAX_RATE = 0.19
  return unitPrice * quantity * TAX_RATE
}

class Product {
  constructor(
    public name: string,
    public price: number
  ) {}
}

// Fácil de entender
const ordersWithTax = adultUsers.map(user => ({
  ...user,
  taxAmount: calculateTaxAmount(user.subtotal, user.quantity)
}))`,
    },
    {
      id: "functions" as Pattern,
      icon: FileCode,
      title: "Funciones Pequeñas",
      description:
        "Las funciones deben hacer una cosa y hacerla bien. Deben ser pequeñas y tener un solo nivel de abstracción.",
      points: [
        "Máximo 20 líneas (idealmente menos)",
        "Un solo nivel de abstracción",
        "Pocos parámetros (máximo 3)",
        "Sin efectos secundarios ocultos",
      ],
      bad: `// ❌ MAL: Función que hace demasiado
function processOrder(order: Order): void {
  // Validación
  if (!order.items || order.items.length === 0) {
    throw new Error('Empty order')
  }
  if (!order.customer.email) {
    throw new Error('Invalid email')
  }
  
  // Cálculo de totales
  let subtotal = 0
  for (const item of order.items) {
    subtotal += item.price * item.quantity
  }
  const tax = subtotal * 0.19
  const total = subtotal + tax
  
  // Guardar en DB
  database.orders.save({
    ...order,
    subtotal,
    tax,
    total,
    status: 'pending'
  })
  
  // Enviar emails
  emailService.send({
    to: order.customer.email,
    subject: 'Order Confirmation',
    body: \`Your order #\${order.id} has been confirmed\`
  })
  
  // Notificar al warehouse
  warehouseAPI.notify(order.id)
}`,
      good: `// ✅ BIEN: Funciones pequeñas y específicas
function processOrder(order: Order): void {
  validateOrder(order)
  const orderWithTotals = calculateOrderTotals(order)
  const savedOrder = saveOrder(orderWithTotals)
  notifyOrderCreated(savedOrder)
}

function validateOrder(order: Order): void {
  if (!order.items || order.items.length === 0) {
    throw new Error('Empty order')
  }
  validateCustomerEmail(order.customer.email)
}

function validateCustomerEmail(email: string): void {
  if (!email || !email.includes('@')) {
    throw new Error('Invalid email')
  }
}

function calculateOrderTotals(order: Order): OrderWithTotals {
  const subtotal = calculateSubtotal(order.items)
  const tax = calculateTax(subtotal)
  return { ...order, subtotal, tax, total: subtotal + tax }
}

function calculateSubtotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => 
    sum + item.price * item.quantity, 0
  )
}

function notifyOrderCreated(order: Order): void {
  sendOrderConfirmationEmail(order)
  notifyWarehouse(order.id)
}`,
    },
    {
      id: "dry" as Pattern,
      icon: Package,
      title: "Don't Repeat Yourself",
      description:
        "Evita la duplicación de código. Cada pieza de conocimiento debe tener una representación única en el sistema.",
      points: [
        "Extrae código duplicado a funciones",
        "Usa composición sobre herencia",
        "Centraliza la lógica de negocio",
        "Crea utilidades reutilizables",
      ],
      bad: `// ❌ MAL: Código duplicado
function getActiveUsers(): User[] {
  return users.filter(user => 
    user.status === 'active' && 
    !user.deleted && 
    user.verified
  )
}

function getActivePremiumUsers(): User[] {
  return users.filter(user => 
    user.status === 'active' && 
    !user.deleted && 
    user.verified && 
    user.subscription === 'premium'
  )
}

function sendEmailToActiveUsers(subject: string, body: string): void {
  const activeUsers = users.filter(user => 
    user.status === 'active' && 
    !user.deleted && 
    user.verified
  )
  
  activeUsers.forEach(user => {
    emailService.send(user.email, subject, body)
  })
}`,
      good: `// ✅ BIEN: Sin duplicación
function isUserActive(user: User): boolean {
  return user.status === 'active' && 
         !user.deleted && 
         user.verified
}

function getActiveUsers(): User[] {
  return users.filter(isUserActive)
}

function getActivePremiumUsers(): User[] {
  return users.filter(user => 
    isUserActive(user) && 
    user.subscription === 'premium'
  )
}

function sendEmailToActiveUsers(
  subject: string, 
  body: string
): void {
  const activeUsers = getActiveUsers()
  sendBulkEmail(activeUsers, subject, body)
}

function sendBulkEmail(
  recipients: User[], 
  subject: string, 
  body: string
): void {
  recipients.forEach(user => {
    emailService.send(user.email, subject, body)
  })
}`,
    },
    {
      id: "comments" as Pattern,
      icon: Sparkles,
      title: "Comentarios Efectivos",
      description: 'El código debe ser autoexplicativo. Los comentarios deben explicar el "por qué", no el "qué".',
      points: [
        "El código limpio raramente necesita comentarios",
        "Evita comentarios obvios",
        "Explica decisiones de negocio complejas",
        "Documenta APIs públicas",
      ],
      bad: `// ❌ MAL: Comentarios innecesarios o engañosos
// Esta función suma dos números
function add(a: number, b: number): number {
  return a + b
}

// Obtener el usuario
const user = await getUser(id)

// Loop a través de los items
for (let i = 0; i < items.length; i++) {
  // Incrementar el contador
  counter++
}

// HACK: Esto no debería estar aquí
// TODO: Arreglar esto mañana
// Esta función está rota pero funciona
function weirdCalculation(x: number): number {
  return x * 2 + 1 // No sé por qué sumamos 1
}

// Variable para el nombre
let n = "John"`,
      good: `// ✅ BIEN: Código autoexplicativo
function add(a: number, b: number): number {
  return a + b
}

const currentUser = await getCurrentUser(id)

items.forEach(item => {
  totalItemsProcessed++
})

/**
 * Aplica descuento progresivo según política comercial:
 * - Primera unidad: precio completo
 * - Segunda unidad: precio completo - 10%
 * - Tercera en adelante: precio completo - 20%
 * 
 * Decisión tomada en reunión con comercial (ticket: COM-1234)
 */
function calculateProgressiveDiscount(
  unitPrice: number,
  quantity: number
): number {
  const SECOND_UNIT_DISCOUNT = 0.1
  const THIRD_PLUS_DISCOUNT = 0.2
  
  if (quantity === 1) return unitPrice
  if (quantity === 2) {
    return unitPrice + (unitPrice * (1 - SECOND_UNIT_DISCOUNT))
  }
  
  return unitPrice + 
         (unitPrice * (1 - SECOND_UNIT_DISCOUNT)) +
         (unitPrice * (quantity - 2) * (1 - THIRD_PLUS_DISCOUNT))
}`,
    },
    {
      id: "error" as Pattern,
      icon: AlertTriangle,
      title: "Manejo de Errores",
      description:
        "Los errores son parte del flujo normal del programa. El manejo de errores debe ser claro, consistente y no debe contaminar la lógica de negocio.",
      points: [
        "Usa excepciones para condiciones excepcionales",
        "No devuelvas null, usa Optional/Maybe",
        "Crea excepciones específicas de dominio",
        "Maneja errores en un solo nivel",
      ],
      bad: `// ❌ MAL: Manejo inconsistente de errores
function getUser(id: string): User | null | undefined {
  try {
    const user = database.findUser(id)
    if (!user) return null
    if (user.deleted) return undefined
    return user
  } catch (e) {
    console.error(e)
    return null
  }
}

function processOrder(userId: string) {
  const user = getUser(userId)
  if (!user) {
    // ¿Es null o undefined? ¿Qué significa cada uno?
    console.log('User not found')
    return -1 // Código mágico
  }
  
  const result = createOrder(user)
  if (result === -1) {
    // Códigos de error mágicos
    return -1
  } else if (result === -2) {
    return -2
  }
  
  return result
}

function createOrder(user: User): number {
  // Devuelve números para indicar éxito/error
  if (!user.verified) return -1
  if (user.balance < 0) return -2
  return 1
}`,
      good: `// ✅ BIEN: Manejo consistente y explícito
// domain/errors.ts
class DomainError extends Error {
  constructor(message: string) {
    super(message)
    this.name = this.constructor.name
  }
}

class UserNotFoundError extends DomainError {
  constructor(userId: string) {
    super(\`User with id \${userId} not found\`)
  }
}

class UserNotVerifiedError extends DomainError {
  constructor(userId: string) {
    super(\`User \${userId} is not verified\`)
  }
}

class InsufficientBalanceError extends DomainError {
  constructor(balance: number) {
    super(\`Insufficient balance: \${balance}\`)
  }
}

// services/UserService.ts
class UserService {
  getUser(id: string): User {
    const user = this.database.findUser(id)
    
    if (!user || user.deleted) {
      throw new UserNotFoundError(id)
    }
    
    return user
  }
}

// services/OrderService.ts
class OrderService {
  processOrder(userId: string): Order {
    const user = this.userService.getUser(userId)
    return this.createOrder(user)
  }

  private createOrder(user: User): Order {
    if (!user.verified) {
      throw new UserNotVerifiedError(user.id)
    }
    
    if (user.balance < 0) {
      throw new InsufficientBalanceError(user.balance)
    }
    
    // Lógica de negocio clara sin mezclar manejo de errores
    const order = new Order(user)
    this.repository.save(order)
    return order
  }
}

// En el controlador o caso de uso
try {
  const order = orderService.processOrder(userId)
  return { success: true, order }
} catch (error) {
  if (error instanceof UserNotFoundError) {
    return { success: false, error: 'Usuario no encontrado' }
  }
  if (error instanceof UserNotVerifiedError) {
    return { success: false, error: 'Usuario no verificado' }
  }
  if (error instanceof InsufficientBalanceError) {
    return { success: false, error: 'Saldo insuficiente' }
  }
  throw error // Re-lanzar errores inesperados
}`,
    },
    {
      id: "magic" as Pattern,
      icon: Hash,
      title: "Sin Números Mágicos",
      description:
        "Los números y strings literales en el código deben tener nombres significativos. Los valores mágicos dificultan la comprensión y el mantenimiento.",
      points: [
        "Usa constantes con nombres descriptivos",
        "Agrupa constantes relacionadas",
        "Documenta el significado de los valores",
        "Facilita cambios futuros",
      ],
      bad: `// ❌ MAL: Números y strings mágicos por todas partes
function calculatePrice(quantity: number, userType: string): number {
  let price = quantity * 29.99
  
  if (quantity > 10) {
    price = price * 0.9 // ¿Qué es 0.9?
  }
  
  if (userType === 'premium') {
    price = price * 0.85 // ¿Y 0.85?
  } else if (userType === 'vip') {
    price = price * 0.75
  }
  
  if (price > 1000) {
    price += 50 // ¿Qué son estos 50?
  }
  
  return price
}

function validateUser(age: number, country: string): boolean {
  if (age < 18) return false
  if (country === 'US' && age < 21) return false
  return true
}

function processOrder(items: number): string {
  if (items > 100) return 'error'
  if (items < 1) return 'error'
  return 'ok'
}`,
      good: `// ✅ BIEN: Constantes con nombres significativos

// config/pricing.ts
export const PRICING = {
  BASE_PRICE: 29.99,
  BULK_DISCOUNT_THRESHOLD: 10,
  BULK_DISCOUNT_RATE: 0.1, // 10% descuento
  SHIPPING_FEE_THRESHOLD: 1000,
  SHIPPING_FEE: 50,
} as const

export const USER_DISCOUNTS = {
  PREMIUM: 0.15, // 15% descuento
  VIP: 0.25, // 25% descuento
  STANDARD: 0,
} as const

// config/validation.ts
export const VALIDATION_RULES = {
  MIN_AGE_GENERAL: 18,
  MIN_AGE_US: 21,
  MIN_ORDER_ITEMS: 1,
  MAX_ORDER_ITEMS: 100,
} as const

export const USER_TYPES = {
  STANDARD: 'standard',
  PREMIUM: 'premium',
  VIP: 'vip',
} as const

export const ORDER_STATUS = {
  SUCCESS: 'ok',
  ERROR: 'error',
} as const

// services/PricingService.ts
class PricingService {
  calculatePrice(
    quantity: number,
    userType: keyof typeof USER_TYPES
  ): number {
    let price = quantity * PRICING.BASE_PRICE
    
    // Aplicar descuento por volumen
    if (quantity > PRICING.BULK_DISCOUNT_THRESHOLD) {
      price = price * (1 - PRICING.BULK_DISCOUNT_RATE)
    }
    
    // Aplicar descuento por tipo de usuario
    const discount = USER_DISCOUNTS[userType] || USER_DISCOUNTS.STANDARD
    price = price * (1 - discount)
    
    // Agregar costo de envío si es necesario
    if (price > PRICING.SHIPPING_FEE_THRESHOLD) {
      price += PRICING.SHIPPING_FEE
    }
    
    return price
  }
}

// services/ValidationService.ts
class ValidationService {
  validateUserAge(age: number, country: string): boolean {
    if (country === 'US') {
      return age >= VALIDATION_RULES.MIN_AGE_US
    }
    return age >= VALIDATION_RULES.MIN_AGE_GENERAL
  }
  
  validateOrderSize(items: number): string {
    if (items < VALIDATION_RULES.MIN_ORDER_ITEMS) {
      return ORDER_STATUS.ERROR
    }
    if (items > VALIDATION_RULES.MAX_ORDER_ITEMS) {
      return ORDER_STATUS.ERROR
    }
    return ORDER_STATUS.SUCCESS
  }
}`,
    },
  ];

  const current = patterns.find((p) => p.id === activePattern)!;
  const Icon = current.icon;

  return (
    <div className="clean-code-patterns">
      <div className="patterns-header">
        <h1>Patrones de Clean Code</h1>
        <p className="patterns-subtitle">Prácticas esenciales que todo desarrollador debe aplicar en su día a día</p>
      </div>

      <div className="patterns-grid">
        {patterns.map((pattern) => {
          const PatternIcon = pattern.icon;
          return (
            <button
              key={pattern.id}
              className={`pattern-card ${activePattern === pattern.id ? "active" : ""}`}
              onClick={() => setActivePattern(pattern.id)}
            >
              <PatternIcon size={32} />
              <h3>{pattern.title}</h3>
            </button>
          );
        })}
      </div>

      <div className="pattern-content">
        <div className="pattern-header">
          <Icon size={48} />
          <h2>{current.title}</h2>
        </div>

        <p className="pattern-description">{current.description}</p>

        <div className="pattern-points">
          <h3>Puntos Clave:</h3>
          <ul>
            {current.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <CodeComparison
          badCode={current.bad}
          goodCode={current.good}
          badLabel="❌ Código Problemático"
          goodLabel="✅ Código Limpio"
        />
      </div>
    </div>
  );
}
