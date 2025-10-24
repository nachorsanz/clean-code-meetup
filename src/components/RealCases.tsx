import { useState } from "react";
import { AlertCircle, ShoppingCart, UserCheck, Database } from "lucide-react";
import "./RealCases.css";
import CodeComparison from "./CodeComparison";

type Case = "validation" | "cart" | "auth" | "api";

export default function RealCases() {
  const [activeCase, setActiveCase] = useState<Case>("validation");

  const cases = [
    {
      id: "validation" as Case,
      icon: AlertCircle,
      title: "Validación de Formularios",
      scenario:
        "Tenemos un formulario de registro con múltiples campos que necesitan validación. El código inicial está acoplado, duplicado y difícil de mantener. Este es un problema muy común en aplicaciones React donde la lógica de validación termina mezclada con los componentes de UI.",
      problems: [
        "Lógica de validación mezclada con UI",
        "Código duplicado en múltiples componentes",
        "Difícil de testear unitariamente",
        "Mensajes de error hardcodeados y sin i18n",
        "Validaciones inconsistentes entre formularios",
      ],
      solutions: [
        "Separar validación de UI (SRP - Single Responsibility)",
        "Crear validadores reutilizables (DRY)",
        "Usar composición de validadores (Composition over Inheritance)",
        "Centralizar mensajes de error",
        "Custom hook para reutilización",
      ],
      principles: [
        "✨ Single Responsibility: cada validador tiene una única responsabilidad",
        "♻️ Don't Repeat Yourself: validadores reutilizables",
        "🔧 Open/Closed: fácil agregar nuevos validadores sin modificar existentes",
        "🎯 Separation of Concerns: UI separada de lógica de validación",
      ],
      bad: `// ❌ ANTES: Lógica acoplada y duplicada
function RegistrationForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: ''
  })
  const [errors, setErrors] = useState({})

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const newErrors: any = {}

    // Validación de email
    if (!formData.email) {
      newErrors.email = 'Email es requerido'
    } else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido'
    }

    // Validación de password
    if (!formData.password) {
      newErrors.password = 'Password es requerido'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password debe tener al menos 8 caracteres'
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Password debe tener una mayúscula'
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = 'Password debe tener un número'
    }

    // Validación de username
    if (!formData.username) {
      newErrors.username = 'Username es requerido'
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username muy corto'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Submit...
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* JSX del formulario */}
    </form>
  )
}`,
      good: `// ✅ DESPUÉS: Validación separada y reutilizable

// validators/validators.ts
interface ValidationResult {
  isValid: boolean
  error?: string
}

type Validator = (value: any) => ValidationResult

const required = (message = 'Campo requerido'): Validator => 
  (value) => ({
    isValid: !!value,
    error: value ? undefined : message
  })

const minLength = (min: number): Validator => 
  (value) => ({
    isValid: value.length >= min,
    error: value.length >= min ? undefined : 
      \`Mínimo \${min} caracteres\`
  })

const email = (): Validator => 
  (value) => {
    const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)
    return {
      isValid,
      error: isValid ? undefined : 'Email inválido'
    }
  }

const pattern = (regex: RegExp, message: string): Validator => 
  (value) => ({
    isValid: regex.test(value),
    error: regex.test(value) ? undefined : message
  })

const compose = (...validators: Validator[]): Validator => 
  (value) => {
    for (const validator of validators) {
      const result = validator(value)
      if (!result.isValid) return result
    }
    return { isValid: true }
  }

// schemas/userSchema.ts
const userValidationSchema = {
  email: compose(
    required('Email es requerido'),
    email()
  ),
  password: compose(
    required('Password es requerido'),
    minLength(8),
    pattern(/[A-Z]/, 'Debe contener una mayúscula'),
    pattern(/[0-9]/, 'Debe contener un número')
  ),
  username: compose(
    required('Username es requerido'),
    minLength(3)
  )
}

// hooks/useFormValidation.ts
function useFormValidation(schema: any) {
  const [errors, setErrors] = useState({})

  const validate = (formData: any): boolean => {
    const newErrors: any = {}
    
    for (const [field, validator] of Object.entries(schema)) {
      const result = (validator as Validator)(formData[field])
      if (!result.isValid) {
        newErrors[field] = result.error
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  return { errors, validate }
}

// RegistrationForm.tsx
function RegistrationForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: ''
  })
  const { errors, validate } = useFormValidation(userValidationSchema)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (validate(formData)) {
      // Submit...
    }
  }

  return <form onSubmit={handleSubmit}>{/* JSX */}</form>
}`,
    },
    {
      id: "cart" as Case,
      icon: ShoppingCart,
      title: "Carrito de Compras",
      scenario:
        "Sistema de carrito de compras con cálculos complejos de descuentos, impuestos y envío. El código original es difícil de entender, mantener y tiene números mágicos por todas partes. Un caso clásico de lógica de negocio acoplada que dificulta agregar nuevos tipos de promociones.",
      problems: [
        "Lógica de negocio esparcida en una sola función",
        "Números mágicos sin constantes descriptivas",
        "Difícil agregar nuevos tipos de descuento",
        "No hay separación de responsabilidades",
        "Imposible testear cálculos individuales",
      ],
      solutions: [
        "Strategy Pattern para descuentos extensibles",
        "Value Object (Money) para manejo de dinero",
        "Separar cálculos en clases especializadas",
        "Dependency Injection para facilitar testing",
        "Eliminar números mágicos con constantes",
      ],
      principles: [
        "🔓 Open/Closed: agregar descuentos sin modificar código existente",
        "🎯 Single Responsibility: cada clase tiene una responsabilidad clara",
        "🔄 Strategy Pattern: diferentes algoritmos de descuento intercambiables",
        "💉 Dependency Inversion: depender de abstracciones, no implementaciones",
      ],
      bad: `// ❌ ANTES: Todo mezclado sin estructura
class ShoppingCart {
  items: CartItem[] = []
  
  calculateTotal(): number {
    let total = 0
    
    // Calcular subtotal
    for (const item of this.items) {
      total += item.price * item.quantity
    }
    
    // Aplicar descuentos
    if (total > 100) {
      total = total * 0.9 // 10% off
    }
    if (this.hasPromoCode('SUMMER')) {
      total = total * 0.85 // 15% off
    }
    if (this.isPremiumMember()) {
      total = total * 0.95 // 5% off
    }
    
    // Calcular impuestos
    const tax = total * 0.19
    total += tax
    
    // Calcular envío
    if (total < 50) {
      total += 5 // Costo de envío
    } else if (total < 100) {
      total += 3 // Envío reducido
    }
    // Envío gratis si total > 100
    
    return total
  }
  
  hasPromoCode(code: string): boolean {
    // Lógica mezclada
    return this.promoCode === code
  }
  
  isPremiumMember(): boolean {
    // Lógica mezclada
    return this.membership === 'premium'
  }
}`,
      good: `// ✅ DESPUÉS: Código estructurado y extensible

// domain/Money.ts
class Money {
  constructor(private amount: number) {}
  
  add(money: Money): Money {
    return new Money(this.amount + money.amount)
  }
  
  multiply(factor: number): Money {
    return new Money(this.amount * factor)
  }
  
  getValue(): number {
    return this.amount
  }
}

// domain/Discount.ts
interface DiscountStrategy {
  apply(subtotal: Money): Money
}

class PercentageDiscount implements DiscountStrategy {
  constructor(private percentage: number) {}
  
  apply(subtotal: Money): Money {
    return subtotal.multiply(1 - this.percentage)
  }
}

class ThresholdDiscount implements DiscountStrategy {
  constructor(
    private threshold: number,
    private percentage: number
  ) {}
  
  apply(subtotal: Money): Money {
    if (subtotal.getValue() > this.threshold) {
      return subtotal.multiply(1 - this.percentage)
    }
    return subtotal
  }
}

// services/PriceCalculator.ts
class PriceCalculator {
  calculateSubtotal(items: CartItem[]): Money {
    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
    return new Money(total)
  }
  
  applyDiscounts(
    subtotal: Money,
    discounts: DiscountStrategy[]
  ): Money {
    return discounts.reduce(
      (total, discount) => discount.apply(total),
      subtotal
    )
  }
  
  calculateTax(amount: Money, rate: number): Money {
    return amount.multiply(rate)
  }
}

// services/ShippingCalculator.ts
class ShippingCalculator {
  calculate(subtotal: Money): Money {
    const amount = subtotal.getValue()
    
    if (amount >= 100) return new Money(0)
    if (amount >= 50) return new Money(3)
    return new Money(5)
  }
}

// ShoppingCart.ts
class ShoppingCart {
  constructor(
    private items: CartItem[],
    private priceCalculator: PriceCalculator,
    private shippingCalculator: ShippingCalculator
  ) {}
  
  calculateTotal(discounts: DiscountStrategy[]): Money {
    const subtotal = this.priceCalculator.calculateSubtotal(this.items)
    const afterDiscount = this.priceCalculator.applyDiscounts(
      subtotal,
      discounts
    )
    const tax = this.priceCalculator.calculateTax(afterDiscount, 0.19)
    const shipping = this.shippingCalculator.calculate(afterDiscount)
    
    return afterDiscount.add(tax).add(shipping)
  }
}`,
    },
    {
      id: "auth" as Case,
      icon: UserCheck,
      title: "Sistema de Autenticación",
      scenario:
        "Implementación de autenticación multi-proveedor (local, Google, GitHub). El código inicial está fuertemente acoplado a implementaciones específicas, haciendo imposible cambiar o agregar proveedores sin reescribir el servicio principal. Un ejemplo perfecto de violación del principio de Inversión de Dependencias.",
      problems: [
        "Alto acoplamiento a implementaciones concretas",
        "Imposible agregar nuevos proveedores sin modificar código",
        "Muy difícil de testear con mocks",
        "Lógica de sesión y autenticación mezcladas",
        "Uso directo de localStorage (dependencia global)",
      ],
      solutions: [
        "Dependency Inversion: depender de interfaces, no clases concretas",
        "Interfaces claras para proveedores de autenticación",
        "Separar gestión de sesiones en su propia abstracción",
        "Factory Pattern para crear servicios",
        "Inyección de dependencias para facilitar testing",
      ],
      principles: [
        "🔄 Dependency Inversion: módulos dependen de abstracciones",
        "🧩 Interface Segregation: interfaces específicas por capacidad",
        "🎯 Single Responsibility: cada clase con un propósito único",
        "🏭 Factory Pattern: creación de objetos centralizada",
      ],
      bad: `// ❌ ANTES: Acoplado a implementaciones concretas
class AuthService {
  login(email: string, password: string, provider: string) {
    if (provider === 'local') {
      // Login local
      const user = database.users.findByEmail(email)
      if (!user || !bcrypt.compare(password, user.password)) {
        throw new Error('Invalid credentials')
      }
      const token = jwt.sign({ id: user.id }, SECRET)
      localStorage.setItem('token', token)
      return user
    } else if (provider === 'google') {
      // Login con Google
      const response = await fetch('https://google.com/oauth', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      localStorage.setItem('token', data.token)
      return data.user
    } else if (provider === 'github') {
      // Login con GitHub
      const response = await fetch('https://github.com/oauth', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      })
      const data = await response.json()
      localStorage.setItem('token', data.token)
      return data.user
    }
  }
  
  logout() {
    localStorage.removeItem('token')
  }
  
  getCurrentUser() {
    const token = localStorage.getItem('token')
    if (!token) return null
    return jwt.verify(token, SECRET)
  }
}`,
      good: `// ✅ DESPUÉS: Desacoplado y extensible

// domain/User.ts
interface User {
  id: string
  email: string
  name: string
}

// domain/AuthProvider.ts
interface AuthProvider {
  authenticate(
    credentials: AuthCredentials
  ): Promise<AuthResult>
  validateToken(token: string): Promise<User | null>
}

interface AuthCredentials {
  email: string
  password: string
}

interface AuthResult {
  user: User
  token: string
}

// providers/LocalAuthProvider.ts
class LocalAuthProvider implements AuthProvider {
  constructor(
    private userRepository: UserRepository,
    private passwordHasher: PasswordHasher,
    private tokenGenerator: TokenGenerator
  ) {}
  
  async authenticate(
    credentials: AuthCredentials
  ): Promise<AuthResult> {
    const user = await this.userRepository.findByEmail(
      credentials.email
    )
    
    if (!user) {
      throw new AuthenticationError('Invalid credentials')
    }
    
    const isValid = await this.passwordHasher.verify(
      credentials.password,
      user.passwordHash
    )
    
    if (!isValid) {
      throw new AuthenticationError('Invalid credentials')
    }
    
    const token = await this.tokenGenerator.generate(user)
    
    return { user, token }
  }
  
  async validateToken(token: string): Promise<User | null> {
    return this.tokenGenerator.verify(token)
  }
}

// providers/OAuthProvider.ts
class OAuthProvider implements AuthProvider {
  constructor(
    private oauthClient: OAuthClient,
    private tokenGenerator: TokenGenerator
  ) {}
  
  async authenticate(
    credentials: AuthCredentials
  ): Promise<AuthResult> {
    const oauthUser = await this.oauthClient.authenticate(
      credentials
    )
    
    const user = this.mapOAuthUser(oauthUser)
    const token = await this.tokenGenerator.generate(user)
    
    return { user, token }
  }
  
  async validateToken(token: string): Promise<User | null> {
    return this.tokenGenerator.verify(token)
  }
  
  private mapOAuthUser(oauthUser: any): User {
    return {
      id: oauthUser.id,
      email: oauthUser.email,
      name: oauthUser.name
    }
  }
}

// services/SessionManager.ts
interface SessionStorage {
  save(token: string): void
  get(): string | null
  clear(): void
}

class LocalStorageSession implements SessionStorage {
  save(token: string): void {
    localStorage.setItem('auth_token', token)
  }
  
  get(): string | null {
    return localStorage.getItem('auth_token')
  }
  
  clear(): void {
    localStorage.removeItem('auth_token')
  }
}

// services/AuthService.ts
class AuthService {
  constructor(
    private provider: AuthProvider,
    private sessionStorage: SessionStorage
  ) {}
  
  async login(credentials: AuthCredentials): Promise<User> {
    const { user, token } = await this.provider.authenticate(
      credentials
    )
    this.sessionStorage.save(token)
    return user
  }
  
  logout(): void {
    this.sessionStorage.clear()
  }
  
  async getCurrentUser(): Promise<User | null> {
    const token = this.sessionStorage.get()
    if (!token) return null
    
    return this.provider.validateToken(token)
  }
}

// Factory para crear servicios
class AuthServiceFactory {
  static createLocal(): AuthService {
    const provider = new LocalAuthProvider(
      new UserRepository(),
      new BCryptHasher(),
      new JWTTokenGenerator()
    )
    return new AuthService(provider, new LocalStorageSession())
  }
  
  static createGoogle(): AuthService {
    const provider = new OAuthProvider(
      new GoogleOAuthClient(),
      new JWTTokenGenerator()
    )
    return new AuthService(provider, new LocalStorageSession())
  }
}`,
    },
    {
      id: "api" as Case,
      icon: Database,
      title: "Cliente API REST",
      scenario:
        "Cliente para consumir una API REST con manejo de errores, autenticación y transformación de datos. El código inicial mezcla todo en servicios monolíticos, haciendo difícil cambiar la API, manejar errores consistentemente o testear. Un caso típico donde se necesita arquitectura en capas.",
      problems: [
        "Lógica HTTP y lógica de negocio mezcladas",
        "Manejo de errores inconsistente y repetitivo",
        "Imposible agregar interceptores o middleware",
        "Transformación de datos acoplada al servicio",
        "Difícil cambiar de API o agregar caché",
        "Testing complicado por dependencias directas",
      ],
      solutions: [
        "Arquitectura en capas (Infrastructure, Domain, Application)",
        "Adapter Pattern para transformar datos de API",
        "Repository Pattern para abstraer acceso a datos",
        "Mapper Pattern para conversión de modelos",
        "Interceptores para concerns transversales",
        "Manejo centralizado de errores",
      ],
      principles: [
        "🏗️ Layered Architecture: separación clara de responsabilidades",
        "🔌 Adapter Pattern: adaptar API externa a dominio interno",
        "📦 Repository Pattern: abstracción de acceso a datos",
        "🔄 Dependency Inversion: servicios dependen de interfaces",
      ],
      bad: `// ❌ ANTES: Todo acoplado
class UserService {
  async getUsers() {
    try {
      const response = await fetch('https://api.example.com/users', {
        headers: {
          'Authorization': \`Bearer \${localStorage.getItem('token')}\`,
          'Content-Type': 'application/json'
        }
      })
      
      if (!response.ok) {
        if (response.status === 401) {
          // Redirect to login
          window.location.href = '/login'
        } else if (response.status === 500) {
          alert('Server error')
        }
        throw new Error('Failed to fetch')
      }
      
      const data = await response.json()
      
      // Transformar datos
      return data.map((user: any) => ({
        id: user.id,
        fullName: \`\${user.first_name} \${user.last_name}\`,
        emailAddress: user.email,
        isActive: user.status === 'active'
      }))
    } catch (error) {
      console.error(error)
      throw error
    }
  }
  
  async createUser(userData: any) {
    try {
      const response = await fetch('https://api.example.com/users', {
        method: 'POST',
        headers: {
          'Authorization': \`Bearer \${localStorage.getItem('token')}\`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          first_name: userData.firstName,
          last_name: userData.lastName,
          email: userData.email
        })
      })
      
      if (!response.ok) {
        if (response.status === 401) {
          window.location.href = '/login'
        }
        throw new Error('Failed to create')
      }
      
      return await response.json()
    } catch (error) {
      console.error(error)
      throw error
    }
  }
}`,
      good: `// ✅ DESPUÉS: Arquitectura en capas

// infrastructure/http/HttpClient.ts
interface HttpClient {
  get<T>(url: string, config?: RequestConfig): Promise<T>
  post<T>(url: string, data: any, config?: RequestConfig): Promise<T>
  put<T>(url: string, data: any, config?: RequestConfig): Promise<T>
  delete<T>(url: string, config?: RequestConfig): Promise<T>
}

class FetchHttpClient implements HttpClient {
  constructor(
    private baseURL: string,
    private interceptors: HttpInterceptor[] = []
  ) {}
  
  async get<T>(url: string, config?: RequestConfig): Promise<T> {
    return this.request<T>('GET', url, undefined, config)
  }
  
  async post<T>(
    url: string,
    data: any,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>('POST', url, data, config)
  }
  
  private async request<T>(
    method: string,
    url: string,
    data?: any,
    config?: RequestConfig
  ): Promise<T> {
    const fullUrl = \`\${this.baseURL}\${url}\`
    
    let requestConfig = {
      method,
      headers: config?.headers || {},
      body: data ? JSON.stringify(data) : undefined
    }
    
    // Aplicar interceptores
    for (const interceptor of this.interceptors) {
      requestConfig = await interceptor.onRequest(requestConfig)
    }
    
    try {
      const response = await fetch(fullUrl, requestConfig)
      
      if (!response.ok) {
        throw await this.handleErrorResponse(response)
      }
      
      return await response.json()
    } catch (error) {
      throw this.handleError(error)
    }
  }
  
  private async handleErrorResponse(
    response: Response
  ): Promise<HttpError> {
    const data = await response.json().catch(() => ({}))
    return new HttpError(response.status, data.message)
  }
  
  private handleError(error: any): Error {
    if (error instanceof HttpError) {
      return error
    }
    return new NetworkError(error.message)
  }
}

// infrastructure/http/interceptors/AuthInterceptor.ts
class AuthInterceptor implements HttpInterceptor {
  constructor(private tokenStorage: TokenStorage) {}
  
  async onRequest(config: RequestConfig): Promise<RequestConfig> {
    const token = this.tokenStorage.getToken()
    if (token) {
      config.headers['Authorization'] = \`Bearer \${token}\`
    }
    return config
  }
}

// domain/repositories/UserRepository.ts
interface UserRepository {
  findAll(): Promise<User[]>
  create(user: CreateUserDTO): Promise<User>
  findById(id: string): Promise<User | null>
}

// infrastructure/repositories/ApiUserRepository.ts
class ApiUserRepository implements UserRepository {
  constructor(
    private httpClient: HttpClient,
    private mapper: UserMapper
  ) {}
  
  async findAll(): Promise<User[]> {
    const data = await this.httpClient.get<ApiUser[]>('/users')
    return data.map(apiUser => this.mapper.toDomain(apiUser))
  }
  
  async create(dto: CreateUserDTO): Promise<User> {
    const apiData = this.mapper.toApi(dto)
    const response = await this.httpClient.post<ApiUser>(
      '/users',
      apiData
    )
    return this.mapper.toDomain(response)
  }
  
  async findById(id: string): Promise<User | null> {
    try {
      const data = await this.httpClient.get<ApiUser>(\`/users/\${id}\`)
      return this.mapper.toDomain(data)
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) {
        return null
      }
      throw error
    }
  }
}

// infrastructure/mappers/UserMapper.ts
class UserMapper {
  toDomain(apiUser: ApiUser): User {
    return {
      id: apiUser.id,
      fullName: \`\${apiUser.first_name} \${apiUser.last_name}\`,
      email: apiUser.email,
      isActive: apiUser.status === 'active'
    }
  }
  
  toApi(dto: CreateUserDTO): ApiCreateUser {
    const [firstName, lastName] = dto.fullName.split(' ')
    return {
      first_name: firstName,
      last_name: lastName,
      email: dto.email
    }
  }
}

// application/services/UserService.ts
class UserService {
  constructor(private userRepository: UserRepository) {}
  
  async getUsers(): Promise<User[]> {
    return this.userRepository.findAll()
  }
  
  async createUser(dto: CreateUserDTO): Promise<User> {
    // Aquí podrías agregar validación, lógica de negocio, etc.
    return this.userRepository.create(dto)
  }
}

// Setup
const httpClient = new FetchHttpClient(
  'https://api.example.com',
  [
    new AuthInterceptor(new LocalStorageTokenStorage()),
    new ContentTypeInterceptor()
  ]
)

const userRepository = new ApiUserRepository(
  httpClient,
  new UserMapper()
)

const userService = new UserService(userRepository)`,
    },
  ];

  const current = cases.find((c) => c.id === activeCase)!;
  const Icon = current.icon;

  return (
    <div className="real-cases">
      <div className="cases-header">
        <h1>Casos Reales</h1>
        <p className="cases-subtitle">
          Refactorizaciones del mundo real: cómo transformar código problemático en soluciones elegantes
        </p>
      </div>

      <div className="cases-grid">
        {cases.map((caseItem) => {
          const CaseIcon = caseItem.icon;
          return (
            <button
              key={caseItem.id}
              className={`case-card ${activeCase === caseItem.id ? "active" : ""}`}
              onClick={() => setActiveCase(caseItem.id)}
            >
              <CaseIcon size={28} />
              <h3>{caseItem.title}</h3>
            </button>
          );
        })}
      </div>

      <div className="case-content">
        <div className="case-header">
          <Icon size={48} />
          <h2>{current.title}</h2>
        </div>

        <div className="case-scenario">
          <h3>📋 Escenario</h3>
          <p>{current.scenario}</p>
        </div>

        <div className="case-comparison-grid">
          <div className="case-list problems">
            <h3>⚠️ Problemas Identificados</h3>
            <ul>
              {current.problems.map((problem, index) => (
                <li key={index}>{problem}</li>
              ))}
            </ul>
          </div>

          <div className="case-list solutions">
            <h3>✅ Soluciones Aplicadas</h3>
            <ul>
              {current.solutions.map((solution, index) => (
                <li key={index}>{solution}</li>
              ))}
            </ul>
          </div>
        </div>

        {current.principles && (
          <div className="case-principles">
            <h3>🎯 Principios y Patrones Aplicados</h3>
            <div className="principles-grid">
              {current.principles.map((principle, index) => (
                <div key={index} className="principle-badge-item">
                  {principle}
                </div>
              ))}
            </div>
          </div>
        )}

        <CodeComparison
          badCode={current.bad}
          goodCode={current.good}
          badLabel="🔴 Código Original (Problemático)"
          goodLabel="🟢 Código Refactorizado (Clean Code)"
        />

        <div className="case-impact">
          <h3>💡 Impacto de la Refactorización</h3>
          <div className="impact-grid">
            <div className="impact-item">
              <strong>Mantenibilidad</strong>
              <p>Más fácil de entender y modificar</p>
            </div>
            <div className="impact-item">
              <strong>Testabilidad</strong>
              <p>Componentes aislados y testeables</p>
            </div>
            <div className="impact-item">
              <strong>Extensibilidad</strong>
              <p>Fácil agregar nuevas funcionalidades</p>
            </div>
            <div className="impact-item">
              <strong>Reutilización</strong>
              <p>Componentes reutilizables en otros contextos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
