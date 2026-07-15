
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Mine
 * 
 */
export type Mine = $Result.DefaultSelection<Prisma.$MinePayload>
/**
 * Model MineOperationalYear
 * 
 */
export type MineOperationalYear = $Result.DefaultSelection<Prisma.$MineOperationalYearPayload>
/**
 * Model EntityMaster
 * 
 */
export type EntityMaster = $Result.DefaultSelection<Prisma.$EntityMasterPayload>
/**
 * Model FunctionMaster
 * 
 */
export type FunctionMaster = $Result.DefaultSelection<Prisma.$FunctionMasterPayload>
/**
 * Model CostItem
 * 
 */
export type CostItem = $Result.DefaultSelection<Prisma.$CostItemPayload>
/**
 * Model CalculationNode
 * 
 */
export type CalculationNode = $Result.DefaultSelection<Prisma.$CalculationNodePayload>
/**
 * Model CalculationInput
 * 
 */
export type CalculationInput = $Result.DefaultSelection<Prisma.$CalculationInputPayload>
/**
 * Model PhaseMaster
 * 
 */
export type PhaseMaster = $Result.DefaultSelection<Prisma.$PhaseMasterPayload>
/**
 * Model CalculationResult
 * 
 */
export type CalculationResult = $Result.DefaultSelection<Prisma.$CalculationResultPayload>
/**
 * Model CalculationDependency
 * 
 */
export type CalculationDependency = $Result.DefaultSelection<Prisma.$CalculationDependencyPayload>
/**
 * Model CalculationFormula
 * 
 */
export type CalculationFormula = $Result.DefaultSelection<Prisma.$CalculationFormulaPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Mines
 * const mines = await prisma.mine.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Mines
   * const mines = await prisma.mine.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.mine`: Exposes CRUD operations for the **Mine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Mines
    * const mines = await prisma.mine.findMany()
    * ```
    */
  get mine(): Prisma.MineDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.mineOperationalYear`: Exposes CRUD operations for the **MineOperationalYear** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MineOperationalYears
    * const mineOperationalYears = await prisma.mineOperationalYear.findMany()
    * ```
    */
  get mineOperationalYear(): Prisma.MineOperationalYearDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.entityMaster`: Exposes CRUD operations for the **EntityMaster** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more EntityMasters
    * const entityMasters = await prisma.entityMaster.findMany()
    * ```
    */
  get entityMaster(): Prisma.EntityMasterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.functionMaster`: Exposes CRUD operations for the **FunctionMaster** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FunctionMasters
    * const functionMasters = await prisma.functionMaster.findMany()
    * ```
    */
  get functionMaster(): Prisma.FunctionMasterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.costItem`: Exposes CRUD operations for the **CostItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CostItems
    * const costItems = await prisma.costItem.findMany()
    * ```
    */
  get costItem(): Prisma.CostItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.calculationNode`: Exposes CRUD operations for the **CalculationNode** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CalculationNodes
    * const calculationNodes = await prisma.calculationNode.findMany()
    * ```
    */
  get calculationNode(): Prisma.CalculationNodeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.calculationInput`: Exposes CRUD operations for the **CalculationInput** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CalculationInputs
    * const calculationInputs = await prisma.calculationInput.findMany()
    * ```
    */
  get calculationInput(): Prisma.CalculationInputDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.phaseMaster`: Exposes CRUD operations for the **PhaseMaster** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PhaseMasters
    * const phaseMasters = await prisma.phaseMaster.findMany()
    * ```
    */
  get phaseMaster(): Prisma.PhaseMasterDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.calculationResult`: Exposes CRUD operations for the **CalculationResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CalculationResults
    * const calculationResults = await prisma.calculationResult.findMany()
    * ```
    */
  get calculationResult(): Prisma.CalculationResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.calculationDependency`: Exposes CRUD operations for the **CalculationDependency** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CalculationDependencies
    * const calculationDependencies = await prisma.calculationDependency.findMany()
    * ```
    */
  get calculationDependency(): Prisma.CalculationDependencyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.calculationFormula`: Exposes CRUD operations for the **CalculationFormula** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CalculationFormulas
    * const calculationFormulas = await prisma.calculationFormula.findMany()
    * ```
    */
  get calculationFormula(): Prisma.CalculationFormulaDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Mine: 'Mine',
    MineOperationalYear: 'MineOperationalYear',
    EntityMaster: 'EntityMaster',
    FunctionMaster: 'FunctionMaster',
    CostItem: 'CostItem',
    CalculationNode: 'CalculationNode',
    CalculationInput: 'CalculationInput',
    PhaseMaster: 'PhaseMaster',
    CalculationResult: 'CalculationResult',
    CalculationDependency: 'CalculationDependency',
    CalculationFormula: 'CalculationFormula'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "mine" | "mineOperationalYear" | "entityMaster" | "functionMaster" | "costItem" | "calculationNode" | "calculationInput" | "phaseMaster" | "calculationResult" | "calculationDependency" | "calculationFormula"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Mine: {
        payload: Prisma.$MinePayload<ExtArgs>
        fields: Prisma.MineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>
          }
          findFirst: {
            args: Prisma.MineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>
          }
          findMany: {
            args: Prisma.MineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>[]
          }
          create: {
            args: Prisma.MineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>
          }
          createMany: {
            args: Prisma.MineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>[]
          }
          delete: {
            args: Prisma.MineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>
          }
          update: {
            args: Prisma.MineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>
          }
          deleteMany: {
            args: Prisma.MineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MineUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>[]
          }
          upsert: {
            args: Prisma.MineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MinePayload>
          }
          aggregate: {
            args: Prisma.MineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMine>
          }
          groupBy: {
            args: Prisma.MineGroupByArgs<ExtArgs>
            result: $Utils.Optional<MineGroupByOutputType>[]
          }
          count: {
            args: Prisma.MineCountArgs<ExtArgs>
            result: $Utils.Optional<MineCountAggregateOutputType> | number
          }
        }
      }
      MineOperationalYear: {
        payload: Prisma.$MineOperationalYearPayload<ExtArgs>
        fields: Prisma.MineOperationalYearFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MineOperationalYearFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MineOperationalYearFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>
          }
          findFirst: {
            args: Prisma.MineOperationalYearFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MineOperationalYearFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>
          }
          findMany: {
            args: Prisma.MineOperationalYearFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>[]
          }
          create: {
            args: Prisma.MineOperationalYearCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>
          }
          createMany: {
            args: Prisma.MineOperationalYearCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MineOperationalYearCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>[]
          }
          delete: {
            args: Prisma.MineOperationalYearDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>
          }
          update: {
            args: Prisma.MineOperationalYearUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>
          }
          deleteMany: {
            args: Prisma.MineOperationalYearDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MineOperationalYearUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MineOperationalYearUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>[]
          }
          upsert: {
            args: Prisma.MineOperationalYearUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MineOperationalYearPayload>
          }
          aggregate: {
            args: Prisma.MineOperationalYearAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMineOperationalYear>
          }
          groupBy: {
            args: Prisma.MineOperationalYearGroupByArgs<ExtArgs>
            result: $Utils.Optional<MineOperationalYearGroupByOutputType>[]
          }
          count: {
            args: Prisma.MineOperationalYearCountArgs<ExtArgs>
            result: $Utils.Optional<MineOperationalYearCountAggregateOutputType> | number
          }
        }
      }
      EntityMaster: {
        payload: Prisma.$EntityMasterPayload<ExtArgs>
        fields: Prisma.EntityMasterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EntityMasterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EntityMasterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>
          }
          findFirst: {
            args: Prisma.EntityMasterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EntityMasterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>
          }
          findMany: {
            args: Prisma.EntityMasterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>[]
          }
          create: {
            args: Prisma.EntityMasterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>
          }
          createMany: {
            args: Prisma.EntityMasterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EntityMasterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>[]
          }
          delete: {
            args: Prisma.EntityMasterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>
          }
          update: {
            args: Prisma.EntityMasterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>
          }
          deleteMany: {
            args: Prisma.EntityMasterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EntityMasterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EntityMasterUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>[]
          }
          upsert: {
            args: Prisma.EntityMasterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EntityMasterPayload>
          }
          aggregate: {
            args: Prisma.EntityMasterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEntityMaster>
          }
          groupBy: {
            args: Prisma.EntityMasterGroupByArgs<ExtArgs>
            result: $Utils.Optional<EntityMasterGroupByOutputType>[]
          }
          count: {
            args: Prisma.EntityMasterCountArgs<ExtArgs>
            result: $Utils.Optional<EntityMasterCountAggregateOutputType> | number
          }
        }
      }
      FunctionMaster: {
        payload: Prisma.$FunctionMasterPayload<ExtArgs>
        fields: Prisma.FunctionMasterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FunctionMasterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FunctionMasterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>
          }
          findFirst: {
            args: Prisma.FunctionMasterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FunctionMasterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>
          }
          findMany: {
            args: Prisma.FunctionMasterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>[]
          }
          create: {
            args: Prisma.FunctionMasterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>
          }
          createMany: {
            args: Prisma.FunctionMasterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FunctionMasterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>[]
          }
          delete: {
            args: Prisma.FunctionMasterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>
          }
          update: {
            args: Prisma.FunctionMasterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>
          }
          deleteMany: {
            args: Prisma.FunctionMasterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FunctionMasterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FunctionMasterUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>[]
          }
          upsert: {
            args: Prisma.FunctionMasterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionMasterPayload>
          }
          aggregate: {
            args: Prisma.FunctionMasterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFunctionMaster>
          }
          groupBy: {
            args: Prisma.FunctionMasterGroupByArgs<ExtArgs>
            result: $Utils.Optional<FunctionMasterGroupByOutputType>[]
          }
          count: {
            args: Prisma.FunctionMasterCountArgs<ExtArgs>
            result: $Utils.Optional<FunctionMasterCountAggregateOutputType> | number
          }
        }
      }
      CostItem: {
        payload: Prisma.$CostItemPayload<ExtArgs>
        fields: Prisma.CostItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CostItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CostItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          findFirst: {
            args: Prisma.CostItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CostItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          findMany: {
            args: Prisma.CostItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>[]
          }
          create: {
            args: Prisma.CostItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          createMany: {
            args: Prisma.CostItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CostItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>[]
          }
          delete: {
            args: Prisma.CostItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          update: {
            args: Prisma.CostItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          deleteMany: {
            args: Prisma.CostItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CostItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CostItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>[]
          }
          upsert: {
            args: Prisma.CostItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CostItemPayload>
          }
          aggregate: {
            args: Prisma.CostItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCostItem>
          }
          groupBy: {
            args: Prisma.CostItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<CostItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.CostItemCountArgs<ExtArgs>
            result: $Utils.Optional<CostItemCountAggregateOutputType> | number
          }
        }
      }
      CalculationNode: {
        payload: Prisma.$CalculationNodePayload<ExtArgs>
        fields: Prisma.CalculationNodeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CalculationNodeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CalculationNodeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>
          }
          findFirst: {
            args: Prisma.CalculationNodeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CalculationNodeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>
          }
          findMany: {
            args: Prisma.CalculationNodeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>[]
          }
          create: {
            args: Prisma.CalculationNodeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>
          }
          createMany: {
            args: Prisma.CalculationNodeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CalculationNodeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>[]
          }
          delete: {
            args: Prisma.CalculationNodeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>
          }
          update: {
            args: Prisma.CalculationNodeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>
          }
          deleteMany: {
            args: Prisma.CalculationNodeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CalculationNodeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CalculationNodeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>[]
          }
          upsert: {
            args: Prisma.CalculationNodeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationNodePayload>
          }
          aggregate: {
            args: Prisma.CalculationNodeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCalculationNode>
          }
          groupBy: {
            args: Prisma.CalculationNodeGroupByArgs<ExtArgs>
            result: $Utils.Optional<CalculationNodeGroupByOutputType>[]
          }
          count: {
            args: Prisma.CalculationNodeCountArgs<ExtArgs>
            result: $Utils.Optional<CalculationNodeCountAggregateOutputType> | number
          }
        }
      }
      CalculationInput: {
        payload: Prisma.$CalculationInputPayload<ExtArgs>
        fields: Prisma.CalculationInputFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CalculationInputFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CalculationInputFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>
          }
          findFirst: {
            args: Prisma.CalculationInputFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CalculationInputFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>
          }
          findMany: {
            args: Prisma.CalculationInputFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>[]
          }
          create: {
            args: Prisma.CalculationInputCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>
          }
          createMany: {
            args: Prisma.CalculationInputCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CalculationInputCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>[]
          }
          delete: {
            args: Prisma.CalculationInputDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>
          }
          update: {
            args: Prisma.CalculationInputUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>
          }
          deleteMany: {
            args: Prisma.CalculationInputDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CalculationInputUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CalculationInputUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>[]
          }
          upsert: {
            args: Prisma.CalculationInputUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationInputPayload>
          }
          aggregate: {
            args: Prisma.CalculationInputAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCalculationInput>
          }
          groupBy: {
            args: Prisma.CalculationInputGroupByArgs<ExtArgs>
            result: $Utils.Optional<CalculationInputGroupByOutputType>[]
          }
          count: {
            args: Prisma.CalculationInputCountArgs<ExtArgs>
            result: $Utils.Optional<CalculationInputCountAggregateOutputType> | number
          }
        }
      }
      PhaseMaster: {
        payload: Prisma.$PhaseMasterPayload<ExtArgs>
        fields: Prisma.PhaseMasterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PhaseMasterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PhaseMasterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>
          }
          findFirst: {
            args: Prisma.PhaseMasterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PhaseMasterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>
          }
          findMany: {
            args: Prisma.PhaseMasterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>[]
          }
          create: {
            args: Prisma.PhaseMasterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>
          }
          createMany: {
            args: Prisma.PhaseMasterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PhaseMasterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>[]
          }
          delete: {
            args: Prisma.PhaseMasterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>
          }
          update: {
            args: Prisma.PhaseMasterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>
          }
          deleteMany: {
            args: Prisma.PhaseMasterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PhaseMasterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PhaseMasterUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>[]
          }
          upsert: {
            args: Prisma.PhaseMasterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PhaseMasterPayload>
          }
          aggregate: {
            args: Prisma.PhaseMasterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePhaseMaster>
          }
          groupBy: {
            args: Prisma.PhaseMasterGroupByArgs<ExtArgs>
            result: $Utils.Optional<PhaseMasterGroupByOutputType>[]
          }
          count: {
            args: Prisma.PhaseMasterCountArgs<ExtArgs>
            result: $Utils.Optional<PhaseMasterCountAggregateOutputType> | number
          }
        }
      }
      CalculationResult: {
        payload: Prisma.$CalculationResultPayload<ExtArgs>
        fields: Prisma.CalculationResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CalculationResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CalculationResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>
          }
          findFirst: {
            args: Prisma.CalculationResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CalculationResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>
          }
          findMany: {
            args: Prisma.CalculationResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>[]
          }
          create: {
            args: Prisma.CalculationResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>
          }
          createMany: {
            args: Prisma.CalculationResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CalculationResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>[]
          }
          delete: {
            args: Prisma.CalculationResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>
          }
          update: {
            args: Prisma.CalculationResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>
          }
          deleteMany: {
            args: Prisma.CalculationResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CalculationResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CalculationResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>[]
          }
          upsert: {
            args: Prisma.CalculationResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationResultPayload>
          }
          aggregate: {
            args: Prisma.CalculationResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCalculationResult>
          }
          groupBy: {
            args: Prisma.CalculationResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<CalculationResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.CalculationResultCountArgs<ExtArgs>
            result: $Utils.Optional<CalculationResultCountAggregateOutputType> | number
          }
        }
      }
      CalculationDependency: {
        payload: Prisma.$CalculationDependencyPayload<ExtArgs>
        fields: Prisma.CalculationDependencyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CalculationDependencyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CalculationDependencyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>
          }
          findFirst: {
            args: Prisma.CalculationDependencyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CalculationDependencyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>
          }
          findMany: {
            args: Prisma.CalculationDependencyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>[]
          }
          create: {
            args: Prisma.CalculationDependencyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>
          }
          createMany: {
            args: Prisma.CalculationDependencyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CalculationDependencyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>[]
          }
          delete: {
            args: Prisma.CalculationDependencyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>
          }
          update: {
            args: Prisma.CalculationDependencyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>
          }
          deleteMany: {
            args: Prisma.CalculationDependencyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CalculationDependencyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CalculationDependencyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>[]
          }
          upsert: {
            args: Prisma.CalculationDependencyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationDependencyPayload>
          }
          aggregate: {
            args: Prisma.CalculationDependencyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCalculationDependency>
          }
          groupBy: {
            args: Prisma.CalculationDependencyGroupByArgs<ExtArgs>
            result: $Utils.Optional<CalculationDependencyGroupByOutputType>[]
          }
          count: {
            args: Prisma.CalculationDependencyCountArgs<ExtArgs>
            result: $Utils.Optional<CalculationDependencyCountAggregateOutputType> | number
          }
        }
      }
      CalculationFormula: {
        payload: Prisma.$CalculationFormulaPayload<ExtArgs>
        fields: Prisma.CalculationFormulaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CalculationFormulaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CalculationFormulaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>
          }
          findFirst: {
            args: Prisma.CalculationFormulaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CalculationFormulaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>
          }
          findMany: {
            args: Prisma.CalculationFormulaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>[]
          }
          create: {
            args: Prisma.CalculationFormulaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>
          }
          createMany: {
            args: Prisma.CalculationFormulaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CalculationFormulaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>[]
          }
          delete: {
            args: Prisma.CalculationFormulaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>
          }
          update: {
            args: Prisma.CalculationFormulaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>
          }
          deleteMany: {
            args: Prisma.CalculationFormulaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CalculationFormulaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CalculationFormulaUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>[]
          }
          upsert: {
            args: Prisma.CalculationFormulaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CalculationFormulaPayload>
          }
          aggregate: {
            args: Prisma.CalculationFormulaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCalculationFormula>
          }
          groupBy: {
            args: Prisma.CalculationFormulaGroupByArgs<ExtArgs>
            result: $Utils.Optional<CalculationFormulaGroupByOutputType>[]
          }
          count: {
            args: Prisma.CalculationFormulaCountArgs<ExtArgs>
            result: $Utils.Optional<CalculationFormulaCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    mine?: MineOmit
    mineOperationalYear?: MineOperationalYearOmit
    entityMaster?: EntityMasterOmit
    functionMaster?: FunctionMasterOmit
    costItem?: CostItemOmit
    calculationNode?: CalculationNodeOmit
    calculationInput?: CalculationInputOmit
    phaseMaster?: PhaseMasterOmit
    calculationResult?: CalculationResultOmit
    calculationDependency?: CalculationDependencyOmit
    calculationFormula?: CalculationFormulaOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type MineCountOutputType
   */

  export type MineCountOutputType = {
    operational_years: number
    cost_items: number
  }

  export type MineCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    operational_years?: boolean | MineCountOutputTypeCountOperational_yearsArgs
    cost_items?: boolean | MineCountOutputTypeCountCost_itemsArgs
  }

  // Custom InputTypes
  /**
   * MineCountOutputType without action
   */
  export type MineCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineCountOutputType
     */
    select?: MineCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MineCountOutputType without action
   */
  export type MineCountOutputTypeCountOperational_yearsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MineOperationalYearWhereInput
  }

  /**
   * MineCountOutputType without action
   */
  export type MineCountOutputTypeCountCost_itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CostItemWhereInput
  }


  /**
   * Count Type EntityMasterCountOutputType
   */

  export type EntityMasterCountOutputType = {
    functions: number
  }

  export type EntityMasterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    functions?: boolean | EntityMasterCountOutputTypeCountFunctionsArgs
  }

  // Custom InputTypes
  /**
   * EntityMasterCountOutputType without action
   */
  export type EntityMasterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMasterCountOutputType
     */
    select?: EntityMasterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EntityMasterCountOutputType without action
   */
  export type EntityMasterCountOutputTypeCountFunctionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FunctionMasterWhereInput
  }


  /**
   * Count Type FunctionMasterCountOutputType
   */

  export type FunctionMasterCountOutputType = {
    cost_items: number
  }

  export type FunctionMasterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_items?: boolean | FunctionMasterCountOutputTypeCountCost_itemsArgs
  }

  // Custom InputTypes
  /**
   * FunctionMasterCountOutputType without action
   */
  export type FunctionMasterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMasterCountOutputType
     */
    select?: FunctionMasterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FunctionMasterCountOutputType without action
   */
  export type FunctionMasterCountOutputTypeCountCost_itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CostItemWhereInput
  }


  /**
   * Count Type CostItemCountOutputType
   */

  export type CostItemCountOutputType = {
    inputs: number
    results: number
    dependencies: number
    formulas: number
  }

  export type CostItemCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inputs?: boolean | CostItemCountOutputTypeCountInputsArgs
    results?: boolean | CostItemCountOutputTypeCountResultsArgs
    dependencies?: boolean | CostItemCountOutputTypeCountDependenciesArgs
    formulas?: boolean | CostItemCountOutputTypeCountFormulasArgs
  }

  // Custom InputTypes
  /**
   * CostItemCountOutputType without action
   */
  export type CostItemCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItemCountOutputType
     */
    select?: CostItemCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CostItemCountOutputType without action
   */
  export type CostItemCountOutputTypeCountInputsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationInputWhereInput
  }

  /**
   * CostItemCountOutputType without action
   */
  export type CostItemCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationResultWhereInput
  }

  /**
   * CostItemCountOutputType without action
   */
  export type CostItemCountOutputTypeCountDependenciesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationDependencyWhereInput
  }

  /**
   * CostItemCountOutputType without action
   */
  export type CostItemCountOutputTypeCountFormulasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationFormulaWhereInput
  }


  /**
   * Count Type CalculationNodeCountOutputType
   */

  export type CalculationNodeCountOutputType = {
    inputs: number
    results: number
  }

  export type CalculationNodeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inputs?: boolean | CalculationNodeCountOutputTypeCountInputsArgs
    results?: boolean | CalculationNodeCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * CalculationNodeCountOutputType without action
   */
  export type CalculationNodeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNodeCountOutputType
     */
    select?: CalculationNodeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CalculationNodeCountOutputType without action
   */
  export type CalculationNodeCountOutputTypeCountInputsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationInputWhereInput
  }

  /**
   * CalculationNodeCountOutputType without action
   */
  export type CalculationNodeCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationResultWhereInput
  }


  /**
   * Count Type PhaseMasterCountOutputType
   */

  export type PhaseMasterCountOutputType = {
    results: number
  }

  export type PhaseMasterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | PhaseMasterCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * PhaseMasterCountOutputType without action
   */
  export type PhaseMasterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMasterCountOutputType
     */
    select?: PhaseMasterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PhaseMasterCountOutputType without action
   */
  export type PhaseMasterCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationResultWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Mine
   */

  export type AggregateMine = {
    _count: MineCountAggregateOutputType | null
    _min: MineMinAggregateOutputType | null
    _max: MineMaxAggregateOutputType | null
  }

  export type MineMinAggregateOutputType = {
    mine_id: string | null
    name: string | null
    type: string | null
    location: string | null
    created_at: Date | null
  }

  export type MineMaxAggregateOutputType = {
    mine_id: string | null
    name: string | null
    type: string | null
    location: string | null
    created_at: Date | null
  }

  export type MineCountAggregateOutputType = {
    mine_id: number
    name: number
    type: number
    location: number
    created_at: number
    _all: number
  }


  export type MineMinAggregateInputType = {
    mine_id?: true
    name?: true
    type?: true
    location?: true
    created_at?: true
  }

  export type MineMaxAggregateInputType = {
    mine_id?: true
    name?: true
    type?: true
    location?: true
    created_at?: true
  }

  export type MineCountAggregateInputType = {
    mine_id?: true
    name?: true
    type?: true
    location?: true
    created_at?: true
    _all?: true
  }

  export type MineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mine to aggregate.
     */
    where?: MineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mines to fetch.
     */
    orderBy?: MineOrderByWithRelationInput | MineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Mines
    **/
    _count?: true | MineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MineMaxAggregateInputType
  }

  export type GetMineAggregateType<T extends MineAggregateArgs> = {
        [P in keyof T & keyof AggregateMine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMine[P]>
      : GetScalarType<T[P], AggregateMine[P]>
  }




  export type MineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MineWhereInput
    orderBy?: MineOrderByWithAggregationInput | MineOrderByWithAggregationInput[]
    by: MineScalarFieldEnum[] | MineScalarFieldEnum
    having?: MineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MineCountAggregateInputType | true
    _min?: MineMinAggregateInputType
    _max?: MineMaxAggregateInputType
  }

  export type MineGroupByOutputType = {
    mine_id: string
    name: string
    type: string | null
    location: string | null
    created_at: Date
    _count: MineCountAggregateOutputType | null
    _min: MineMinAggregateOutputType | null
    _max: MineMaxAggregateOutputType | null
  }

  type GetMineGroupByPayload<T extends MineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MineGroupByOutputType[P]>
            : GetScalarType<T[P], MineGroupByOutputType[P]>
        }
      >
    >


  export type MineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    mine_id?: boolean
    name?: boolean
    type?: boolean
    location?: boolean
    created_at?: boolean
    operational_years?: boolean | Mine$operational_yearsArgs<ExtArgs>
    cost_items?: boolean | Mine$cost_itemsArgs<ExtArgs>
    _count?: boolean | MineCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mine"]>

  export type MineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    mine_id?: boolean
    name?: boolean
    type?: boolean
    location?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["mine"]>

  export type MineSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    mine_id?: boolean
    name?: boolean
    type?: boolean
    location?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["mine"]>

  export type MineSelectScalar = {
    mine_id?: boolean
    name?: boolean
    type?: boolean
    location?: boolean
    created_at?: boolean
  }

  export type MineOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"mine_id" | "name" | "type" | "location" | "created_at", ExtArgs["result"]["mine"]>
  export type MineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    operational_years?: boolean | Mine$operational_yearsArgs<ExtArgs>
    cost_items?: boolean | Mine$cost_itemsArgs<ExtArgs>
    _count?: boolean | MineCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type MineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type MineIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $MinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Mine"
    objects: {
      operational_years: Prisma.$MineOperationalYearPayload<ExtArgs>[]
      cost_items: Prisma.$CostItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      mine_id: string
      name: string
      type: string | null
      location: string | null
      created_at: Date
    }, ExtArgs["result"]["mine"]>
    composites: {}
  }

  type MineGetPayload<S extends boolean | null | undefined | MineDefaultArgs> = $Result.GetResult<Prisma.$MinePayload, S>

  type MineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MineCountAggregateInputType | true
    }

  export interface MineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Mine'], meta: { name: 'Mine' } }
    /**
     * Find zero or one Mine that matches the filter.
     * @param {MineFindUniqueArgs} args - Arguments to find a Mine
     * @example
     * // Get one Mine
     * const mine = await prisma.mine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MineFindUniqueArgs>(args: SelectSubset<T, MineFindUniqueArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Mine that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MineFindUniqueOrThrowArgs} args - Arguments to find a Mine
     * @example
     * // Get one Mine
     * const mine = await prisma.mine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MineFindUniqueOrThrowArgs>(args: SelectSubset<T, MineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineFindFirstArgs} args - Arguments to find a Mine
     * @example
     * // Get one Mine
     * const mine = await prisma.mine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MineFindFirstArgs>(args?: SelectSubset<T, MineFindFirstArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Mine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineFindFirstOrThrowArgs} args - Arguments to find a Mine
     * @example
     * // Get one Mine
     * const mine = await prisma.mine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MineFindFirstOrThrowArgs>(args?: SelectSubset<T, MineFindFirstOrThrowArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Mines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Mines
     * const mines = await prisma.mine.findMany()
     * 
     * // Get first 10 Mines
     * const mines = await prisma.mine.findMany({ take: 10 })
     * 
     * // Only select the `mine_id`
     * const mineWithMine_idOnly = await prisma.mine.findMany({ select: { mine_id: true } })
     * 
     */
    findMany<T extends MineFindManyArgs>(args?: SelectSubset<T, MineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Mine.
     * @param {MineCreateArgs} args - Arguments to create a Mine.
     * @example
     * // Create one Mine
     * const Mine = await prisma.mine.create({
     *   data: {
     *     // ... data to create a Mine
     *   }
     * })
     * 
     */
    create<T extends MineCreateArgs>(args: SelectSubset<T, MineCreateArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Mines.
     * @param {MineCreateManyArgs} args - Arguments to create many Mines.
     * @example
     * // Create many Mines
     * const mine = await prisma.mine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MineCreateManyArgs>(args?: SelectSubset<T, MineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Mines and returns the data saved in the database.
     * @param {MineCreateManyAndReturnArgs} args - Arguments to create many Mines.
     * @example
     * // Create many Mines
     * const mine = await prisma.mine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Mines and only return the `mine_id`
     * const mineWithMine_idOnly = await prisma.mine.createManyAndReturn({
     *   select: { mine_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MineCreateManyAndReturnArgs>(args?: SelectSubset<T, MineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Mine.
     * @param {MineDeleteArgs} args - Arguments to delete one Mine.
     * @example
     * // Delete one Mine
     * const Mine = await prisma.mine.delete({
     *   where: {
     *     // ... filter to delete one Mine
     *   }
     * })
     * 
     */
    delete<T extends MineDeleteArgs>(args: SelectSubset<T, MineDeleteArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Mine.
     * @param {MineUpdateArgs} args - Arguments to update one Mine.
     * @example
     * // Update one Mine
     * const mine = await prisma.mine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MineUpdateArgs>(args: SelectSubset<T, MineUpdateArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Mines.
     * @param {MineDeleteManyArgs} args - Arguments to filter Mines to delete.
     * @example
     * // Delete a few Mines
     * const { count } = await prisma.mine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MineDeleteManyArgs>(args?: SelectSubset<T, MineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Mines
     * const mine = await prisma.mine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MineUpdateManyArgs>(args: SelectSubset<T, MineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Mines and returns the data updated in the database.
     * @param {MineUpdateManyAndReturnArgs} args - Arguments to update many Mines.
     * @example
     * // Update many Mines
     * const mine = await prisma.mine.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Mines and only return the `mine_id`
     * const mineWithMine_idOnly = await prisma.mine.updateManyAndReturn({
     *   select: { mine_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MineUpdateManyAndReturnArgs>(args: SelectSubset<T, MineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Mine.
     * @param {MineUpsertArgs} args - Arguments to update or create a Mine.
     * @example
     * // Update or create a Mine
     * const mine = await prisma.mine.upsert({
     *   create: {
     *     // ... data to create a Mine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Mine we want to update
     *   }
     * })
     */
    upsert<T extends MineUpsertArgs>(args: SelectSubset<T, MineUpsertArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Mines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineCountArgs} args - Arguments to filter Mines to count.
     * @example
     * // Count the number of Mines
     * const count = await prisma.mine.count({
     *   where: {
     *     // ... the filter for the Mines we want to count
     *   }
     * })
    **/
    count<T extends MineCountArgs>(
      args?: Subset<T, MineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Mine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MineAggregateArgs>(args: Subset<T, MineAggregateArgs>): Prisma.PrismaPromise<GetMineAggregateType<T>>

    /**
     * Group by Mine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MineGroupByArgs['orderBy'] }
        : { orderBy?: MineGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Mine model
   */
  readonly fields: MineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Mine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    operational_years<T extends Mine$operational_yearsArgs<ExtArgs> = {}>(args?: Subset<T, Mine$operational_yearsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cost_items<T extends Mine$cost_itemsArgs<ExtArgs> = {}>(args?: Subset<T, Mine$cost_itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Mine model
   */
  interface MineFieldRefs {
    readonly mine_id: FieldRef<"Mine", 'String'>
    readonly name: FieldRef<"Mine", 'String'>
    readonly type: FieldRef<"Mine", 'String'>
    readonly location: FieldRef<"Mine", 'String'>
    readonly created_at: FieldRef<"Mine", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Mine findUnique
   */
  export type MineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * Filter, which Mine to fetch.
     */
    where: MineWhereUniqueInput
  }

  /**
   * Mine findUniqueOrThrow
   */
  export type MineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * Filter, which Mine to fetch.
     */
    where: MineWhereUniqueInput
  }

  /**
   * Mine findFirst
   */
  export type MineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * Filter, which Mine to fetch.
     */
    where?: MineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mines to fetch.
     */
    orderBy?: MineOrderByWithRelationInput | MineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Mines.
     */
    cursor?: MineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mines.
     */
    distinct?: MineScalarFieldEnum | MineScalarFieldEnum[]
  }

  /**
   * Mine findFirstOrThrow
   */
  export type MineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * Filter, which Mine to fetch.
     */
    where?: MineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mines to fetch.
     */
    orderBy?: MineOrderByWithRelationInput | MineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Mines.
     */
    cursor?: MineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mines.
     */
    distinct?: MineScalarFieldEnum | MineScalarFieldEnum[]
  }

  /**
   * Mine findMany
   */
  export type MineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * Filter, which Mines to fetch.
     */
    where?: MineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Mines to fetch.
     */
    orderBy?: MineOrderByWithRelationInput | MineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Mines.
     */
    cursor?: MineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Mines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Mines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Mines.
     */
    distinct?: MineScalarFieldEnum | MineScalarFieldEnum[]
  }

  /**
   * Mine create
   */
  export type MineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * The data needed to create a Mine.
     */
    data: XOR<MineCreateInput, MineUncheckedCreateInput>
  }

  /**
   * Mine createMany
   */
  export type MineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Mines.
     */
    data: MineCreateManyInput | MineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Mine createManyAndReturn
   */
  export type MineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * The data used to create many Mines.
     */
    data: MineCreateManyInput | MineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Mine update
   */
  export type MineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * The data needed to update a Mine.
     */
    data: XOR<MineUpdateInput, MineUncheckedUpdateInput>
    /**
     * Choose, which Mine to update.
     */
    where: MineWhereUniqueInput
  }

  /**
   * Mine updateMany
   */
  export type MineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Mines.
     */
    data: XOR<MineUpdateManyMutationInput, MineUncheckedUpdateManyInput>
    /**
     * Filter which Mines to update
     */
    where?: MineWhereInput
    /**
     * Limit how many Mines to update.
     */
    limit?: number
  }

  /**
   * Mine updateManyAndReturn
   */
  export type MineUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * The data used to update Mines.
     */
    data: XOR<MineUpdateManyMutationInput, MineUncheckedUpdateManyInput>
    /**
     * Filter which Mines to update
     */
    where?: MineWhereInput
    /**
     * Limit how many Mines to update.
     */
    limit?: number
  }

  /**
   * Mine upsert
   */
  export type MineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * The filter to search for the Mine to update in case it exists.
     */
    where: MineWhereUniqueInput
    /**
     * In case the Mine found by the `where` argument doesn't exist, create a new Mine with this data.
     */
    create: XOR<MineCreateInput, MineUncheckedCreateInput>
    /**
     * In case the Mine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MineUpdateInput, MineUncheckedUpdateInput>
  }

  /**
   * Mine delete
   */
  export type MineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
    /**
     * Filter which Mine to delete.
     */
    where: MineWhereUniqueInput
  }

  /**
   * Mine deleteMany
   */
  export type MineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Mines to delete
     */
    where?: MineWhereInput
    /**
     * Limit how many Mines to delete.
     */
    limit?: number
  }

  /**
   * Mine.operational_years
   */
  export type Mine$operational_yearsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    where?: MineOperationalYearWhereInput
    orderBy?: MineOperationalYearOrderByWithRelationInput | MineOperationalYearOrderByWithRelationInput[]
    cursor?: MineOperationalYearWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MineOperationalYearScalarFieldEnum | MineOperationalYearScalarFieldEnum[]
  }

  /**
   * Mine.cost_items
   */
  export type Mine$cost_itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    where?: CostItemWhereInput
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    cursor?: CostItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * Mine without action
   */
  export type MineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Mine
     */
    select?: MineSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Mine
     */
    omit?: MineOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineInclude<ExtArgs> | null
  }


  /**
   * Model MineOperationalYear
   */

  export type AggregateMineOperationalYear = {
    _count: MineOperationalYearCountAggregateOutputType | null
    _avg: MineOperationalYearAvgAggregateOutputType | null
    _sum: MineOperationalYearSumAggregateOutputType | null
    _min: MineOperationalYearMinAggregateOutputType | null
    _max: MineOperationalYearMaxAggregateOutputType | null
  }

  export type MineOperationalYearAvgAggregateOutputType = {
    year: number | null
  }

  export type MineOperationalYearSumAggregateOutputType = {
    year: number | null
  }

  export type MineOperationalYearMinAggregateOutputType = {
    id: string | null
    mine_id: string | null
    year: number | null
    is_active: string | null
  }

  export type MineOperationalYearMaxAggregateOutputType = {
    id: string | null
    mine_id: string | null
    year: number | null
    is_active: string | null
  }

  export type MineOperationalYearCountAggregateOutputType = {
    id: number
    mine_id: number
    year: number
    is_active: number
    _all: number
  }


  export type MineOperationalYearAvgAggregateInputType = {
    year?: true
  }

  export type MineOperationalYearSumAggregateInputType = {
    year?: true
  }

  export type MineOperationalYearMinAggregateInputType = {
    id?: true
    mine_id?: true
    year?: true
    is_active?: true
  }

  export type MineOperationalYearMaxAggregateInputType = {
    id?: true
    mine_id?: true
    year?: true
    is_active?: true
  }

  export type MineOperationalYearCountAggregateInputType = {
    id?: true
    mine_id?: true
    year?: true
    is_active?: true
    _all?: true
  }

  export type MineOperationalYearAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MineOperationalYear to aggregate.
     */
    where?: MineOperationalYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MineOperationalYears to fetch.
     */
    orderBy?: MineOperationalYearOrderByWithRelationInput | MineOperationalYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MineOperationalYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MineOperationalYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MineOperationalYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MineOperationalYears
    **/
    _count?: true | MineOperationalYearCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MineOperationalYearAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MineOperationalYearSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MineOperationalYearMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MineOperationalYearMaxAggregateInputType
  }

  export type GetMineOperationalYearAggregateType<T extends MineOperationalYearAggregateArgs> = {
        [P in keyof T & keyof AggregateMineOperationalYear]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMineOperationalYear[P]>
      : GetScalarType<T[P], AggregateMineOperationalYear[P]>
  }




  export type MineOperationalYearGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MineOperationalYearWhereInput
    orderBy?: MineOperationalYearOrderByWithAggregationInput | MineOperationalYearOrderByWithAggregationInput[]
    by: MineOperationalYearScalarFieldEnum[] | MineOperationalYearScalarFieldEnum
    having?: MineOperationalYearScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MineOperationalYearCountAggregateInputType | true
    _avg?: MineOperationalYearAvgAggregateInputType
    _sum?: MineOperationalYearSumAggregateInputType
    _min?: MineOperationalYearMinAggregateInputType
    _max?: MineOperationalYearMaxAggregateInputType
  }

  export type MineOperationalYearGroupByOutputType = {
    id: string
    mine_id: string
    year: number
    is_active: string
    _count: MineOperationalYearCountAggregateOutputType | null
    _avg: MineOperationalYearAvgAggregateOutputType | null
    _sum: MineOperationalYearSumAggregateOutputType | null
    _min: MineOperationalYearMinAggregateOutputType | null
    _max: MineOperationalYearMaxAggregateOutputType | null
  }

  type GetMineOperationalYearGroupByPayload<T extends MineOperationalYearGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MineOperationalYearGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MineOperationalYearGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MineOperationalYearGroupByOutputType[P]>
            : GetScalarType<T[P], MineOperationalYearGroupByOutputType[P]>
        }
      >
    >


  export type MineOperationalYearSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mine_id?: boolean
    year?: boolean
    is_active?: boolean
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mineOperationalYear"]>

  export type MineOperationalYearSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mine_id?: boolean
    year?: boolean
    is_active?: boolean
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mineOperationalYear"]>

  export type MineOperationalYearSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    mine_id?: boolean
    year?: boolean
    is_active?: boolean
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["mineOperationalYear"]>

  export type MineOperationalYearSelectScalar = {
    id?: boolean
    mine_id?: boolean
    year?: boolean
    is_active?: boolean
  }

  export type MineOperationalYearOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "mine_id" | "year" | "is_active", ExtArgs["result"]["mineOperationalYear"]>
  export type MineOperationalYearInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }
  export type MineOperationalYearIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }
  export type MineOperationalYearIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }

  export type $MineOperationalYearPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MineOperationalYear"
    objects: {
      mine: Prisma.$MinePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      mine_id: string
      year: number
      is_active: string
    }, ExtArgs["result"]["mineOperationalYear"]>
    composites: {}
  }

  type MineOperationalYearGetPayload<S extends boolean | null | undefined | MineOperationalYearDefaultArgs> = $Result.GetResult<Prisma.$MineOperationalYearPayload, S>

  type MineOperationalYearCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MineOperationalYearFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MineOperationalYearCountAggregateInputType | true
    }

  export interface MineOperationalYearDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MineOperationalYear'], meta: { name: 'MineOperationalYear' } }
    /**
     * Find zero or one MineOperationalYear that matches the filter.
     * @param {MineOperationalYearFindUniqueArgs} args - Arguments to find a MineOperationalYear
     * @example
     * // Get one MineOperationalYear
     * const mineOperationalYear = await prisma.mineOperationalYear.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MineOperationalYearFindUniqueArgs>(args: SelectSubset<T, MineOperationalYearFindUniqueArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MineOperationalYear that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MineOperationalYearFindUniqueOrThrowArgs} args - Arguments to find a MineOperationalYear
     * @example
     * // Get one MineOperationalYear
     * const mineOperationalYear = await prisma.mineOperationalYear.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MineOperationalYearFindUniqueOrThrowArgs>(args: SelectSubset<T, MineOperationalYearFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MineOperationalYear that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineOperationalYearFindFirstArgs} args - Arguments to find a MineOperationalYear
     * @example
     * // Get one MineOperationalYear
     * const mineOperationalYear = await prisma.mineOperationalYear.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MineOperationalYearFindFirstArgs>(args?: SelectSubset<T, MineOperationalYearFindFirstArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MineOperationalYear that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineOperationalYearFindFirstOrThrowArgs} args - Arguments to find a MineOperationalYear
     * @example
     * // Get one MineOperationalYear
     * const mineOperationalYear = await prisma.mineOperationalYear.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MineOperationalYearFindFirstOrThrowArgs>(args?: SelectSubset<T, MineOperationalYearFindFirstOrThrowArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MineOperationalYears that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineOperationalYearFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MineOperationalYears
     * const mineOperationalYears = await prisma.mineOperationalYear.findMany()
     * 
     * // Get first 10 MineOperationalYears
     * const mineOperationalYears = await prisma.mineOperationalYear.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mineOperationalYearWithIdOnly = await prisma.mineOperationalYear.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MineOperationalYearFindManyArgs>(args?: SelectSubset<T, MineOperationalYearFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MineOperationalYear.
     * @param {MineOperationalYearCreateArgs} args - Arguments to create a MineOperationalYear.
     * @example
     * // Create one MineOperationalYear
     * const MineOperationalYear = await prisma.mineOperationalYear.create({
     *   data: {
     *     // ... data to create a MineOperationalYear
     *   }
     * })
     * 
     */
    create<T extends MineOperationalYearCreateArgs>(args: SelectSubset<T, MineOperationalYearCreateArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MineOperationalYears.
     * @param {MineOperationalYearCreateManyArgs} args - Arguments to create many MineOperationalYears.
     * @example
     * // Create many MineOperationalYears
     * const mineOperationalYear = await prisma.mineOperationalYear.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MineOperationalYearCreateManyArgs>(args?: SelectSubset<T, MineOperationalYearCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MineOperationalYears and returns the data saved in the database.
     * @param {MineOperationalYearCreateManyAndReturnArgs} args - Arguments to create many MineOperationalYears.
     * @example
     * // Create many MineOperationalYears
     * const mineOperationalYear = await prisma.mineOperationalYear.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MineOperationalYears and only return the `id`
     * const mineOperationalYearWithIdOnly = await prisma.mineOperationalYear.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MineOperationalYearCreateManyAndReturnArgs>(args?: SelectSubset<T, MineOperationalYearCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MineOperationalYear.
     * @param {MineOperationalYearDeleteArgs} args - Arguments to delete one MineOperationalYear.
     * @example
     * // Delete one MineOperationalYear
     * const MineOperationalYear = await prisma.mineOperationalYear.delete({
     *   where: {
     *     // ... filter to delete one MineOperationalYear
     *   }
     * })
     * 
     */
    delete<T extends MineOperationalYearDeleteArgs>(args: SelectSubset<T, MineOperationalYearDeleteArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MineOperationalYear.
     * @param {MineOperationalYearUpdateArgs} args - Arguments to update one MineOperationalYear.
     * @example
     * // Update one MineOperationalYear
     * const mineOperationalYear = await prisma.mineOperationalYear.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MineOperationalYearUpdateArgs>(args: SelectSubset<T, MineOperationalYearUpdateArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MineOperationalYears.
     * @param {MineOperationalYearDeleteManyArgs} args - Arguments to filter MineOperationalYears to delete.
     * @example
     * // Delete a few MineOperationalYears
     * const { count } = await prisma.mineOperationalYear.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MineOperationalYearDeleteManyArgs>(args?: SelectSubset<T, MineOperationalYearDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MineOperationalYears.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineOperationalYearUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MineOperationalYears
     * const mineOperationalYear = await prisma.mineOperationalYear.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MineOperationalYearUpdateManyArgs>(args: SelectSubset<T, MineOperationalYearUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MineOperationalYears and returns the data updated in the database.
     * @param {MineOperationalYearUpdateManyAndReturnArgs} args - Arguments to update many MineOperationalYears.
     * @example
     * // Update many MineOperationalYears
     * const mineOperationalYear = await prisma.mineOperationalYear.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MineOperationalYears and only return the `id`
     * const mineOperationalYearWithIdOnly = await prisma.mineOperationalYear.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MineOperationalYearUpdateManyAndReturnArgs>(args: SelectSubset<T, MineOperationalYearUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MineOperationalYear.
     * @param {MineOperationalYearUpsertArgs} args - Arguments to update or create a MineOperationalYear.
     * @example
     * // Update or create a MineOperationalYear
     * const mineOperationalYear = await prisma.mineOperationalYear.upsert({
     *   create: {
     *     // ... data to create a MineOperationalYear
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MineOperationalYear we want to update
     *   }
     * })
     */
    upsert<T extends MineOperationalYearUpsertArgs>(args: SelectSubset<T, MineOperationalYearUpsertArgs<ExtArgs>>): Prisma__MineOperationalYearClient<$Result.GetResult<Prisma.$MineOperationalYearPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MineOperationalYears.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineOperationalYearCountArgs} args - Arguments to filter MineOperationalYears to count.
     * @example
     * // Count the number of MineOperationalYears
     * const count = await prisma.mineOperationalYear.count({
     *   where: {
     *     // ... the filter for the MineOperationalYears we want to count
     *   }
     * })
    **/
    count<T extends MineOperationalYearCountArgs>(
      args?: Subset<T, MineOperationalYearCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MineOperationalYearCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MineOperationalYear.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineOperationalYearAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MineOperationalYearAggregateArgs>(args: Subset<T, MineOperationalYearAggregateArgs>): Prisma.PrismaPromise<GetMineOperationalYearAggregateType<T>>

    /**
     * Group by MineOperationalYear.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MineOperationalYearGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MineOperationalYearGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MineOperationalYearGroupByArgs['orderBy'] }
        : { orderBy?: MineOperationalYearGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MineOperationalYearGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMineOperationalYearGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MineOperationalYear model
   */
  readonly fields: MineOperationalYearFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MineOperationalYear.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MineOperationalYearClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    mine<T extends MineDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MineDefaultArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MineOperationalYear model
   */
  interface MineOperationalYearFieldRefs {
    readonly id: FieldRef<"MineOperationalYear", 'String'>
    readonly mine_id: FieldRef<"MineOperationalYear", 'String'>
    readonly year: FieldRef<"MineOperationalYear", 'Int'>
    readonly is_active: FieldRef<"MineOperationalYear", 'String'>
  }
    

  // Custom InputTypes
  /**
   * MineOperationalYear findUnique
   */
  export type MineOperationalYearFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * Filter, which MineOperationalYear to fetch.
     */
    where: MineOperationalYearWhereUniqueInput
  }

  /**
   * MineOperationalYear findUniqueOrThrow
   */
  export type MineOperationalYearFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * Filter, which MineOperationalYear to fetch.
     */
    where: MineOperationalYearWhereUniqueInput
  }

  /**
   * MineOperationalYear findFirst
   */
  export type MineOperationalYearFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * Filter, which MineOperationalYear to fetch.
     */
    where?: MineOperationalYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MineOperationalYears to fetch.
     */
    orderBy?: MineOperationalYearOrderByWithRelationInput | MineOperationalYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MineOperationalYears.
     */
    cursor?: MineOperationalYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MineOperationalYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MineOperationalYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MineOperationalYears.
     */
    distinct?: MineOperationalYearScalarFieldEnum | MineOperationalYearScalarFieldEnum[]
  }

  /**
   * MineOperationalYear findFirstOrThrow
   */
  export type MineOperationalYearFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * Filter, which MineOperationalYear to fetch.
     */
    where?: MineOperationalYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MineOperationalYears to fetch.
     */
    orderBy?: MineOperationalYearOrderByWithRelationInput | MineOperationalYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MineOperationalYears.
     */
    cursor?: MineOperationalYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MineOperationalYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MineOperationalYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MineOperationalYears.
     */
    distinct?: MineOperationalYearScalarFieldEnum | MineOperationalYearScalarFieldEnum[]
  }

  /**
   * MineOperationalYear findMany
   */
  export type MineOperationalYearFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * Filter, which MineOperationalYears to fetch.
     */
    where?: MineOperationalYearWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MineOperationalYears to fetch.
     */
    orderBy?: MineOperationalYearOrderByWithRelationInput | MineOperationalYearOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MineOperationalYears.
     */
    cursor?: MineOperationalYearWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MineOperationalYears from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MineOperationalYears.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MineOperationalYears.
     */
    distinct?: MineOperationalYearScalarFieldEnum | MineOperationalYearScalarFieldEnum[]
  }

  /**
   * MineOperationalYear create
   */
  export type MineOperationalYearCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * The data needed to create a MineOperationalYear.
     */
    data: XOR<MineOperationalYearCreateInput, MineOperationalYearUncheckedCreateInput>
  }

  /**
   * MineOperationalYear createMany
   */
  export type MineOperationalYearCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MineOperationalYears.
     */
    data: MineOperationalYearCreateManyInput | MineOperationalYearCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MineOperationalYear createManyAndReturn
   */
  export type MineOperationalYearCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * The data used to create many MineOperationalYears.
     */
    data: MineOperationalYearCreateManyInput | MineOperationalYearCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MineOperationalYear update
   */
  export type MineOperationalYearUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * The data needed to update a MineOperationalYear.
     */
    data: XOR<MineOperationalYearUpdateInput, MineOperationalYearUncheckedUpdateInput>
    /**
     * Choose, which MineOperationalYear to update.
     */
    where: MineOperationalYearWhereUniqueInput
  }

  /**
   * MineOperationalYear updateMany
   */
  export type MineOperationalYearUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MineOperationalYears.
     */
    data: XOR<MineOperationalYearUpdateManyMutationInput, MineOperationalYearUncheckedUpdateManyInput>
    /**
     * Filter which MineOperationalYears to update
     */
    where?: MineOperationalYearWhereInput
    /**
     * Limit how many MineOperationalYears to update.
     */
    limit?: number
  }

  /**
   * MineOperationalYear updateManyAndReturn
   */
  export type MineOperationalYearUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * The data used to update MineOperationalYears.
     */
    data: XOR<MineOperationalYearUpdateManyMutationInput, MineOperationalYearUncheckedUpdateManyInput>
    /**
     * Filter which MineOperationalYears to update
     */
    where?: MineOperationalYearWhereInput
    /**
     * Limit how many MineOperationalYears to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MineOperationalYear upsert
   */
  export type MineOperationalYearUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * The filter to search for the MineOperationalYear to update in case it exists.
     */
    where: MineOperationalYearWhereUniqueInput
    /**
     * In case the MineOperationalYear found by the `where` argument doesn't exist, create a new MineOperationalYear with this data.
     */
    create: XOR<MineOperationalYearCreateInput, MineOperationalYearUncheckedCreateInput>
    /**
     * In case the MineOperationalYear was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MineOperationalYearUpdateInput, MineOperationalYearUncheckedUpdateInput>
  }

  /**
   * MineOperationalYear delete
   */
  export type MineOperationalYearDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
    /**
     * Filter which MineOperationalYear to delete.
     */
    where: MineOperationalYearWhereUniqueInput
  }

  /**
   * MineOperationalYear deleteMany
   */
  export type MineOperationalYearDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MineOperationalYears to delete
     */
    where?: MineOperationalYearWhereInput
    /**
     * Limit how many MineOperationalYears to delete.
     */
    limit?: number
  }

  /**
   * MineOperationalYear without action
   */
  export type MineOperationalYearDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MineOperationalYear
     */
    select?: MineOperationalYearSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MineOperationalYear
     */
    omit?: MineOperationalYearOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MineOperationalYearInclude<ExtArgs> | null
  }


  /**
   * Model EntityMaster
   */

  export type AggregateEntityMaster = {
    _count: EntityMasterCountAggregateOutputType | null
    _min: EntityMasterMinAggregateOutputType | null
    _max: EntityMasterMaxAggregateOutputType | null
  }

  export type EntityMasterMinAggregateOutputType = {
    entity_master_id: string | null
    name: string | null
  }

  export type EntityMasterMaxAggregateOutputType = {
    entity_master_id: string | null
    name: string | null
  }

  export type EntityMasterCountAggregateOutputType = {
    entity_master_id: number
    name: number
    _all: number
  }


  export type EntityMasterMinAggregateInputType = {
    entity_master_id?: true
    name?: true
  }

  export type EntityMasterMaxAggregateInputType = {
    entity_master_id?: true
    name?: true
  }

  export type EntityMasterCountAggregateInputType = {
    entity_master_id?: true
    name?: true
    _all?: true
  }

  export type EntityMasterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EntityMaster to aggregate.
     */
    where?: EntityMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EntityMasters to fetch.
     */
    orderBy?: EntityMasterOrderByWithRelationInput | EntityMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EntityMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EntityMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EntityMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned EntityMasters
    **/
    _count?: true | EntityMasterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EntityMasterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EntityMasterMaxAggregateInputType
  }

  export type GetEntityMasterAggregateType<T extends EntityMasterAggregateArgs> = {
        [P in keyof T & keyof AggregateEntityMaster]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEntityMaster[P]>
      : GetScalarType<T[P], AggregateEntityMaster[P]>
  }




  export type EntityMasterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EntityMasterWhereInput
    orderBy?: EntityMasterOrderByWithAggregationInput | EntityMasterOrderByWithAggregationInput[]
    by: EntityMasterScalarFieldEnum[] | EntityMasterScalarFieldEnum
    having?: EntityMasterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EntityMasterCountAggregateInputType | true
    _min?: EntityMasterMinAggregateInputType
    _max?: EntityMasterMaxAggregateInputType
  }

  export type EntityMasterGroupByOutputType = {
    entity_master_id: string
    name: string
    _count: EntityMasterCountAggregateOutputType | null
    _min: EntityMasterMinAggregateOutputType | null
    _max: EntityMasterMaxAggregateOutputType | null
  }

  type GetEntityMasterGroupByPayload<T extends EntityMasterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EntityMasterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EntityMasterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EntityMasterGroupByOutputType[P]>
            : GetScalarType<T[P], EntityMasterGroupByOutputType[P]>
        }
      >
    >


  export type EntityMasterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    entity_master_id?: boolean
    name?: boolean
    functions?: boolean | EntityMaster$functionsArgs<ExtArgs>
    _count?: boolean | EntityMasterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["entityMaster"]>

  export type EntityMasterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    entity_master_id?: boolean
    name?: boolean
  }, ExtArgs["result"]["entityMaster"]>

  export type EntityMasterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    entity_master_id?: boolean
    name?: boolean
  }, ExtArgs["result"]["entityMaster"]>

  export type EntityMasterSelectScalar = {
    entity_master_id?: boolean
    name?: boolean
  }

  export type EntityMasterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"entity_master_id" | "name", ExtArgs["result"]["entityMaster"]>
  export type EntityMasterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    functions?: boolean | EntityMaster$functionsArgs<ExtArgs>
    _count?: boolean | EntityMasterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EntityMasterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type EntityMasterIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $EntityMasterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "EntityMaster"
    objects: {
      functions: Prisma.$FunctionMasterPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      entity_master_id: string
      name: string
    }, ExtArgs["result"]["entityMaster"]>
    composites: {}
  }

  type EntityMasterGetPayload<S extends boolean | null | undefined | EntityMasterDefaultArgs> = $Result.GetResult<Prisma.$EntityMasterPayload, S>

  type EntityMasterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EntityMasterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EntityMasterCountAggregateInputType | true
    }

  export interface EntityMasterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['EntityMaster'], meta: { name: 'EntityMaster' } }
    /**
     * Find zero or one EntityMaster that matches the filter.
     * @param {EntityMasterFindUniqueArgs} args - Arguments to find a EntityMaster
     * @example
     * // Get one EntityMaster
     * const entityMaster = await prisma.entityMaster.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EntityMasterFindUniqueArgs>(args: SelectSubset<T, EntityMasterFindUniqueArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one EntityMaster that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EntityMasterFindUniqueOrThrowArgs} args - Arguments to find a EntityMaster
     * @example
     * // Get one EntityMaster
     * const entityMaster = await prisma.entityMaster.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EntityMasterFindUniqueOrThrowArgs>(args: SelectSubset<T, EntityMasterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EntityMaster that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EntityMasterFindFirstArgs} args - Arguments to find a EntityMaster
     * @example
     * // Get one EntityMaster
     * const entityMaster = await prisma.entityMaster.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EntityMasterFindFirstArgs>(args?: SelectSubset<T, EntityMasterFindFirstArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first EntityMaster that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EntityMasterFindFirstOrThrowArgs} args - Arguments to find a EntityMaster
     * @example
     * // Get one EntityMaster
     * const entityMaster = await prisma.entityMaster.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EntityMasterFindFirstOrThrowArgs>(args?: SelectSubset<T, EntityMasterFindFirstOrThrowArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more EntityMasters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EntityMasterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EntityMasters
     * const entityMasters = await prisma.entityMaster.findMany()
     * 
     * // Get first 10 EntityMasters
     * const entityMasters = await prisma.entityMaster.findMany({ take: 10 })
     * 
     * // Only select the `entity_master_id`
     * const entityMasterWithEntity_master_idOnly = await prisma.entityMaster.findMany({ select: { entity_master_id: true } })
     * 
     */
    findMany<T extends EntityMasterFindManyArgs>(args?: SelectSubset<T, EntityMasterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a EntityMaster.
     * @param {EntityMasterCreateArgs} args - Arguments to create a EntityMaster.
     * @example
     * // Create one EntityMaster
     * const EntityMaster = await prisma.entityMaster.create({
     *   data: {
     *     // ... data to create a EntityMaster
     *   }
     * })
     * 
     */
    create<T extends EntityMasterCreateArgs>(args: SelectSubset<T, EntityMasterCreateArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many EntityMasters.
     * @param {EntityMasterCreateManyArgs} args - Arguments to create many EntityMasters.
     * @example
     * // Create many EntityMasters
     * const entityMaster = await prisma.entityMaster.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EntityMasterCreateManyArgs>(args?: SelectSubset<T, EntityMasterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many EntityMasters and returns the data saved in the database.
     * @param {EntityMasterCreateManyAndReturnArgs} args - Arguments to create many EntityMasters.
     * @example
     * // Create many EntityMasters
     * const entityMaster = await prisma.entityMaster.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many EntityMasters and only return the `entity_master_id`
     * const entityMasterWithEntity_master_idOnly = await prisma.entityMaster.createManyAndReturn({
     *   select: { entity_master_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EntityMasterCreateManyAndReturnArgs>(args?: SelectSubset<T, EntityMasterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a EntityMaster.
     * @param {EntityMasterDeleteArgs} args - Arguments to delete one EntityMaster.
     * @example
     * // Delete one EntityMaster
     * const EntityMaster = await prisma.entityMaster.delete({
     *   where: {
     *     // ... filter to delete one EntityMaster
     *   }
     * })
     * 
     */
    delete<T extends EntityMasterDeleteArgs>(args: SelectSubset<T, EntityMasterDeleteArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one EntityMaster.
     * @param {EntityMasterUpdateArgs} args - Arguments to update one EntityMaster.
     * @example
     * // Update one EntityMaster
     * const entityMaster = await prisma.entityMaster.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EntityMasterUpdateArgs>(args: SelectSubset<T, EntityMasterUpdateArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more EntityMasters.
     * @param {EntityMasterDeleteManyArgs} args - Arguments to filter EntityMasters to delete.
     * @example
     * // Delete a few EntityMasters
     * const { count } = await prisma.entityMaster.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EntityMasterDeleteManyArgs>(args?: SelectSubset<T, EntityMasterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EntityMasters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EntityMasterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EntityMasters
     * const entityMaster = await prisma.entityMaster.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EntityMasterUpdateManyArgs>(args: SelectSubset<T, EntityMasterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more EntityMasters and returns the data updated in the database.
     * @param {EntityMasterUpdateManyAndReturnArgs} args - Arguments to update many EntityMasters.
     * @example
     * // Update many EntityMasters
     * const entityMaster = await prisma.entityMaster.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more EntityMasters and only return the `entity_master_id`
     * const entityMasterWithEntity_master_idOnly = await prisma.entityMaster.updateManyAndReturn({
     *   select: { entity_master_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EntityMasterUpdateManyAndReturnArgs>(args: SelectSubset<T, EntityMasterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one EntityMaster.
     * @param {EntityMasterUpsertArgs} args - Arguments to update or create a EntityMaster.
     * @example
     * // Update or create a EntityMaster
     * const entityMaster = await prisma.entityMaster.upsert({
     *   create: {
     *     // ... data to create a EntityMaster
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EntityMaster we want to update
     *   }
     * })
     */
    upsert<T extends EntityMasterUpsertArgs>(args: SelectSubset<T, EntityMasterUpsertArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of EntityMasters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EntityMasterCountArgs} args - Arguments to filter EntityMasters to count.
     * @example
     * // Count the number of EntityMasters
     * const count = await prisma.entityMaster.count({
     *   where: {
     *     // ... the filter for the EntityMasters we want to count
     *   }
     * })
    **/
    count<T extends EntityMasterCountArgs>(
      args?: Subset<T, EntityMasterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EntityMasterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a EntityMaster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EntityMasterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EntityMasterAggregateArgs>(args: Subset<T, EntityMasterAggregateArgs>): Prisma.PrismaPromise<GetEntityMasterAggregateType<T>>

    /**
     * Group by EntityMaster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EntityMasterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EntityMasterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EntityMasterGroupByArgs['orderBy'] }
        : { orderBy?: EntityMasterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EntityMasterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEntityMasterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the EntityMaster model
   */
  readonly fields: EntityMasterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for EntityMaster.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EntityMasterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    functions<T extends EntityMaster$functionsArgs<ExtArgs> = {}>(args?: Subset<T, EntityMaster$functionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the EntityMaster model
   */
  interface EntityMasterFieldRefs {
    readonly entity_master_id: FieldRef<"EntityMaster", 'String'>
    readonly name: FieldRef<"EntityMaster", 'String'>
  }
    

  // Custom InputTypes
  /**
   * EntityMaster findUnique
   */
  export type EntityMasterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * Filter, which EntityMaster to fetch.
     */
    where: EntityMasterWhereUniqueInput
  }

  /**
   * EntityMaster findUniqueOrThrow
   */
  export type EntityMasterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * Filter, which EntityMaster to fetch.
     */
    where: EntityMasterWhereUniqueInput
  }

  /**
   * EntityMaster findFirst
   */
  export type EntityMasterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * Filter, which EntityMaster to fetch.
     */
    where?: EntityMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EntityMasters to fetch.
     */
    orderBy?: EntityMasterOrderByWithRelationInput | EntityMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EntityMasters.
     */
    cursor?: EntityMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EntityMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EntityMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EntityMasters.
     */
    distinct?: EntityMasterScalarFieldEnum | EntityMasterScalarFieldEnum[]
  }

  /**
   * EntityMaster findFirstOrThrow
   */
  export type EntityMasterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * Filter, which EntityMaster to fetch.
     */
    where?: EntityMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EntityMasters to fetch.
     */
    orderBy?: EntityMasterOrderByWithRelationInput | EntityMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for EntityMasters.
     */
    cursor?: EntityMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EntityMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EntityMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EntityMasters.
     */
    distinct?: EntityMasterScalarFieldEnum | EntityMasterScalarFieldEnum[]
  }

  /**
   * EntityMaster findMany
   */
  export type EntityMasterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * Filter, which EntityMasters to fetch.
     */
    where?: EntityMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of EntityMasters to fetch.
     */
    orderBy?: EntityMasterOrderByWithRelationInput | EntityMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing EntityMasters.
     */
    cursor?: EntityMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` EntityMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` EntityMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of EntityMasters.
     */
    distinct?: EntityMasterScalarFieldEnum | EntityMasterScalarFieldEnum[]
  }

  /**
   * EntityMaster create
   */
  export type EntityMasterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * The data needed to create a EntityMaster.
     */
    data: XOR<EntityMasterCreateInput, EntityMasterUncheckedCreateInput>
  }

  /**
   * EntityMaster createMany
   */
  export type EntityMasterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many EntityMasters.
     */
    data: EntityMasterCreateManyInput | EntityMasterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EntityMaster createManyAndReturn
   */
  export type EntityMasterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * The data used to create many EntityMasters.
     */
    data: EntityMasterCreateManyInput | EntityMasterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * EntityMaster update
   */
  export type EntityMasterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * The data needed to update a EntityMaster.
     */
    data: XOR<EntityMasterUpdateInput, EntityMasterUncheckedUpdateInput>
    /**
     * Choose, which EntityMaster to update.
     */
    where: EntityMasterWhereUniqueInput
  }

  /**
   * EntityMaster updateMany
   */
  export type EntityMasterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update EntityMasters.
     */
    data: XOR<EntityMasterUpdateManyMutationInput, EntityMasterUncheckedUpdateManyInput>
    /**
     * Filter which EntityMasters to update
     */
    where?: EntityMasterWhereInput
    /**
     * Limit how many EntityMasters to update.
     */
    limit?: number
  }

  /**
   * EntityMaster updateManyAndReturn
   */
  export type EntityMasterUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * The data used to update EntityMasters.
     */
    data: XOR<EntityMasterUpdateManyMutationInput, EntityMasterUncheckedUpdateManyInput>
    /**
     * Filter which EntityMasters to update
     */
    where?: EntityMasterWhereInput
    /**
     * Limit how many EntityMasters to update.
     */
    limit?: number
  }

  /**
   * EntityMaster upsert
   */
  export type EntityMasterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * The filter to search for the EntityMaster to update in case it exists.
     */
    where: EntityMasterWhereUniqueInput
    /**
     * In case the EntityMaster found by the `where` argument doesn't exist, create a new EntityMaster with this data.
     */
    create: XOR<EntityMasterCreateInput, EntityMasterUncheckedCreateInput>
    /**
     * In case the EntityMaster was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EntityMasterUpdateInput, EntityMasterUncheckedUpdateInput>
  }

  /**
   * EntityMaster delete
   */
  export type EntityMasterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
    /**
     * Filter which EntityMaster to delete.
     */
    where: EntityMasterWhereUniqueInput
  }

  /**
   * EntityMaster deleteMany
   */
  export type EntityMasterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which EntityMasters to delete
     */
    where?: EntityMasterWhereInput
    /**
     * Limit how many EntityMasters to delete.
     */
    limit?: number
  }

  /**
   * EntityMaster.functions
   */
  export type EntityMaster$functionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    where?: FunctionMasterWhereInput
    orderBy?: FunctionMasterOrderByWithRelationInput | FunctionMasterOrderByWithRelationInput[]
    cursor?: FunctionMasterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FunctionMasterScalarFieldEnum | FunctionMasterScalarFieldEnum[]
  }

  /**
   * EntityMaster without action
   */
  export type EntityMasterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EntityMaster
     */
    select?: EntityMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the EntityMaster
     */
    omit?: EntityMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EntityMasterInclude<ExtArgs> | null
  }


  /**
   * Model FunctionMaster
   */

  export type AggregateFunctionMaster = {
    _count: FunctionMasterCountAggregateOutputType | null
    _min: FunctionMasterMinAggregateOutputType | null
    _max: FunctionMasterMaxAggregateOutputType | null
  }

  export type FunctionMasterMinAggregateOutputType = {
    function_master_id: string | null
    entity_master_id: string | null
    function_name: string | null
  }

  export type FunctionMasterMaxAggregateOutputType = {
    function_master_id: string | null
    entity_master_id: string | null
    function_name: string | null
  }

  export type FunctionMasterCountAggregateOutputType = {
    function_master_id: number
    entity_master_id: number
    function_name: number
    _all: number
  }


  export type FunctionMasterMinAggregateInputType = {
    function_master_id?: true
    entity_master_id?: true
    function_name?: true
  }

  export type FunctionMasterMaxAggregateInputType = {
    function_master_id?: true
    entity_master_id?: true
    function_name?: true
  }

  export type FunctionMasterCountAggregateInputType = {
    function_master_id?: true
    entity_master_id?: true
    function_name?: true
    _all?: true
  }

  export type FunctionMasterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FunctionMaster to aggregate.
     */
    where?: FunctionMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionMasters to fetch.
     */
    orderBy?: FunctionMasterOrderByWithRelationInput | FunctionMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FunctionMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FunctionMasters
    **/
    _count?: true | FunctionMasterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FunctionMasterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FunctionMasterMaxAggregateInputType
  }

  export type GetFunctionMasterAggregateType<T extends FunctionMasterAggregateArgs> = {
        [P in keyof T & keyof AggregateFunctionMaster]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFunctionMaster[P]>
      : GetScalarType<T[P], AggregateFunctionMaster[P]>
  }




  export type FunctionMasterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FunctionMasterWhereInput
    orderBy?: FunctionMasterOrderByWithAggregationInput | FunctionMasterOrderByWithAggregationInput[]
    by: FunctionMasterScalarFieldEnum[] | FunctionMasterScalarFieldEnum
    having?: FunctionMasterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FunctionMasterCountAggregateInputType | true
    _min?: FunctionMasterMinAggregateInputType
    _max?: FunctionMasterMaxAggregateInputType
  }

  export type FunctionMasterGroupByOutputType = {
    function_master_id: string
    entity_master_id: string
    function_name: string
    _count: FunctionMasterCountAggregateOutputType | null
    _min: FunctionMasterMinAggregateOutputType | null
    _max: FunctionMasterMaxAggregateOutputType | null
  }

  type GetFunctionMasterGroupByPayload<T extends FunctionMasterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FunctionMasterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FunctionMasterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FunctionMasterGroupByOutputType[P]>
            : GetScalarType<T[P], FunctionMasterGroupByOutputType[P]>
        }
      >
    >


  export type FunctionMasterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    function_master_id?: boolean
    entity_master_id?: boolean
    function_name?: boolean
    entity?: boolean | EntityMasterDefaultArgs<ExtArgs>
    cost_items?: boolean | FunctionMaster$cost_itemsArgs<ExtArgs>
    _count?: boolean | FunctionMasterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["functionMaster"]>

  export type FunctionMasterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    function_master_id?: boolean
    entity_master_id?: boolean
    function_name?: boolean
    entity?: boolean | EntityMasterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["functionMaster"]>

  export type FunctionMasterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    function_master_id?: boolean
    entity_master_id?: boolean
    function_name?: boolean
    entity?: boolean | EntityMasterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["functionMaster"]>

  export type FunctionMasterSelectScalar = {
    function_master_id?: boolean
    entity_master_id?: boolean
    function_name?: boolean
  }

  export type FunctionMasterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"function_master_id" | "entity_master_id" | "function_name", ExtArgs["result"]["functionMaster"]>
  export type FunctionMasterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entity?: boolean | EntityMasterDefaultArgs<ExtArgs>
    cost_items?: boolean | FunctionMaster$cost_itemsArgs<ExtArgs>
    _count?: boolean | FunctionMasterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FunctionMasterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entity?: boolean | EntityMasterDefaultArgs<ExtArgs>
  }
  export type FunctionMasterIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    entity?: boolean | EntityMasterDefaultArgs<ExtArgs>
  }

  export type $FunctionMasterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FunctionMaster"
    objects: {
      entity: Prisma.$EntityMasterPayload<ExtArgs>
      cost_items: Prisma.$CostItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      function_master_id: string
      entity_master_id: string
      function_name: string
    }, ExtArgs["result"]["functionMaster"]>
    composites: {}
  }

  type FunctionMasterGetPayload<S extends boolean | null | undefined | FunctionMasterDefaultArgs> = $Result.GetResult<Prisma.$FunctionMasterPayload, S>

  type FunctionMasterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FunctionMasterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FunctionMasterCountAggregateInputType | true
    }

  export interface FunctionMasterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FunctionMaster'], meta: { name: 'FunctionMaster' } }
    /**
     * Find zero or one FunctionMaster that matches the filter.
     * @param {FunctionMasterFindUniqueArgs} args - Arguments to find a FunctionMaster
     * @example
     * // Get one FunctionMaster
     * const functionMaster = await prisma.functionMaster.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FunctionMasterFindUniqueArgs>(args: SelectSubset<T, FunctionMasterFindUniqueArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FunctionMaster that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FunctionMasterFindUniqueOrThrowArgs} args - Arguments to find a FunctionMaster
     * @example
     * // Get one FunctionMaster
     * const functionMaster = await prisma.functionMaster.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FunctionMasterFindUniqueOrThrowArgs>(args: SelectSubset<T, FunctionMasterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FunctionMaster that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionMasterFindFirstArgs} args - Arguments to find a FunctionMaster
     * @example
     * // Get one FunctionMaster
     * const functionMaster = await prisma.functionMaster.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FunctionMasterFindFirstArgs>(args?: SelectSubset<T, FunctionMasterFindFirstArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FunctionMaster that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionMasterFindFirstOrThrowArgs} args - Arguments to find a FunctionMaster
     * @example
     * // Get one FunctionMaster
     * const functionMaster = await prisma.functionMaster.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FunctionMasterFindFirstOrThrowArgs>(args?: SelectSubset<T, FunctionMasterFindFirstOrThrowArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FunctionMasters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionMasterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FunctionMasters
     * const functionMasters = await prisma.functionMaster.findMany()
     * 
     * // Get first 10 FunctionMasters
     * const functionMasters = await prisma.functionMaster.findMany({ take: 10 })
     * 
     * // Only select the `function_master_id`
     * const functionMasterWithFunction_master_idOnly = await prisma.functionMaster.findMany({ select: { function_master_id: true } })
     * 
     */
    findMany<T extends FunctionMasterFindManyArgs>(args?: SelectSubset<T, FunctionMasterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FunctionMaster.
     * @param {FunctionMasterCreateArgs} args - Arguments to create a FunctionMaster.
     * @example
     * // Create one FunctionMaster
     * const FunctionMaster = await prisma.functionMaster.create({
     *   data: {
     *     // ... data to create a FunctionMaster
     *   }
     * })
     * 
     */
    create<T extends FunctionMasterCreateArgs>(args: SelectSubset<T, FunctionMasterCreateArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FunctionMasters.
     * @param {FunctionMasterCreateManyArgs} args - Arguments to create many FunctionMasters.
     * @example
     * // Create many FunctionMasters
     * const functionMaster = await prisma.functionMaster.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FunctionMasterCreateManyArgs>(args?: SelectSubset<T, FunctionMasterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FunctionMasters and returns the data saved in the database.
     * @param {FunctionMasterCreateManyAndReturnArgs} args - Arguments to create many FunctionMasters.
     * @example
     * // Create many FunctionMasters
     * const functionMaster = await prisma.functionMaster.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FunctionMasters and only return the `function_master_id`
     * const functionMasterWithFunction_master_idOnly = await prisma.functionMaster.createManyAndReturn({
     *   select: { function_master_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FunctionMasterCreateManyAndReturnArgs>(args?: SelectSubset<T, FunctionMasterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FunctionMaster.
     * @param {FunctionMasterDeleteArgs} args - Arguments to delete one FunctionMaster.
     * @example
     * // Delete one FunctionMaster
     * const FunctionMaster = await prisma.functionMaster.delete({
     *   where: {
     *     // ... filter to delete one FunctionMaster
     *   }
     * })
     * 
     */
    delete<T extends FunctionMasterDeleteArgs>(args: SelectSubset<T, FunctionMasterDeleteArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FunctionMaster.
     * @param {FunctionMasterUpdateArgs} args - Arguments to update one FunctionMaster.
     * @example
     * // Update one FunctionMaster
     * const functionMaster = await prisma.functionMaster.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FunctionMasterUpdateArgs>(args: SelectSubset<T, FunctionMasterUpdateArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FunctionMasters.
     * @param {FunctionMasterDeleteManyArgs} args - Arguments to filter FunctionMasters to delete.
     * @example
     * // Delete a few FunctionMasters
     * const { count } = await prisma.functionMaster.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FunctionMasterDeleteManyArgs>(args?: SelectSubset<T, FunctionMasterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FunctionMasters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionMasterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FunctionMasters
     * const functionMaster = await prisma.functionMaster.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FunctionMasterUpdateManyArgs>(args: SelectSubset<T, FunctionMasterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FunctionMasters and returns the data updated in the database.
     * @param {FunctionMasterUpdateManyAndReturnArgs} args - Arguments to update many FunctionMasters.
     * @example
     * // Update many FunctionMasters
     * const functionMaster = await prisma.functionMaster.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FunctionMasters and only return the `function_master_id`
     * const functionMasterWithFunction_master_idOnly = await prisma.functionMaster.updateManyAndReturn({
     *   select: { function_master_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FunctionMasterUpdateManyAndReturnArgs>(args: SelectSubset<T, FunctionMasterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FunctionMaster.
     * @param {FunctionMasterUpsertArgs} args - Arguments to update or create a FunctionMaster.
     * @example
     * // Update or create a FunctionMaster
     * const functionMaster = await prisma.functionMaster.upsert({
     *   create: {
     *     // ... data to create a FunctionMaster
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FunctionMaster we want to update
     *   }
     * })
     */
    upsert<T extends FunctionMasterUpsertArgs>(args: SelectSubset<T, FunctionMasterUpsertArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FunctionMasters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionMasterCountArgs} args - Arguments to filter FunctionMasters to count.
     * @example
     * // Count the number of FunctionMasters
     * const count = await prisma.functionMaster.count({
     *   where: {
     *     // ... the filter for the FunctionMasters we want to count
     *   }
     * })
    **/
    count<T extends FunctionMasterCountArgs>(
      args?: Subset<T, FunctionMasterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FunctionMasterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FunctionMaster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionMasterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FunctionMasterAggregateArgs>(args: Subset<T, FunctionMasterAggregateArgs>): Prisma.PrismaPromise<GetFunctionMasterAggregateType<T>>

    /**
     * Group by FunctionMaster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionMasterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FunctionMasterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FunctionMasterGroupByArgs['orderBy'] }
        : { orderBy?: FunctionMasterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FunctionMasterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFunctionMasterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FunctionMaster model
   */
  readonly fields: FunctionMasterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FunctionMaster.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FunctionMasterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    entity<T extends EntityMasterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EntityMasterDefaultArgs<ExtArgs>>): Prisma__EntityMasterClient<$Result.GetResult<Prisma.$EntityMasterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    cost_items<T extends FunctionMaster$cost_itemsArgs<ExtArgs> = {}>(args?: Subset<T, FunctionMaster$cost_itemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FunctionMaster model
   */
  interface FunctionMasterFieldRefs {
    readonly function_master_id: FieldRef<"FunctionMaster", 'String'>
    readonly entity_master_id: FieldRef<"FunctionMaster", 'String'>
    readonly function_name: FieldRef<"FunctionMaster", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FunctionMaster findUnique
   */
  export type FunctionMasterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * Filter, which FunctionMaster to fetch.
     */
    where: FunctionMasterWhereUniqueInput
  }

  /**
   * FunctionMaster findUniqueOrThrow
   */
  export type FunctionMasterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * Filter, which FunctionMaster to fetch.
     */
    where: FunctionMasterWhereUniqueInput
  }

  /**
   * FunctionMaster findFirst
   */
  export type FunctionMasterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * Filter, which FunctionMaster to fetch.
     */
    where?: FunctionMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionMasters to fetch.
     */
    orderBy?: FunctionMasterOrderByWithRelationInput | FunctionMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FunctionMasters.
     */
    cursor?: FunctionMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FunctionMasters.
     */
    distinct?: FunctionMasterScalarFieldEnum | FunctionMasterScalarFieldEnum[]
  }

  /**
   * FunctionMaster findFirstOrThrow
   */
  export type FunctionMasterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * Filter, which FunctionMaster to fetch.
     */
    where?: FunctionMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionMasters to fetch.
     */
    orderBy?: FunctionMasterOrderByWithRelationInput | FunctionMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FunctionMasters.
     */
    cursor?: FunctionMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FunctionMasters.
     */
    distinct?: FunctionMasterScalarFieldEnum | FunctionMasterScalarFieldEnum[]
  }

  /**
   * FunctionMaster findMany
   */
  export type FunctionMasterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * Filter, which FunctionMasters to fetch.
     */
    where?: FunctionMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionMasters to fetch.
     */
    orderBy?: FunctionMasterOrderByWithRelationInput | FunctionMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FunctionMasters.
     */
    cursor?: FunctionMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FunctionMasters.
     */
    distinct?: FunctionMasterScalarFieldEnum | FunctionMasterScalarFieldEnum[]
  }

  /**
   * FunctionMaster create
   */
  export type FunctionMasterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * The data needed to create a FunctionMaster.
     */
    data: XOR<FunctionMasterCreateInput, FunctionMasterUncheckedCreateInput>
  }

  /**
   * FunctionMaster createMany
   */
  export type FunctionMasterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FunctionMasters.
     */
    data: FunctionMasterCreateManyInput | FunctionMasterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FunctionMaster createManyAndReturn
   */
  export type FunctionMasterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * The data used to create many FunctionMasters.
     */
    data: FunctionMasterCreateManyInput | FunctionMasterCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FunctionMaster update
   */
  export type FunctionMasterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * The data needed to update a FunctionMaster.
     */
    data: XOR<FunctionMasterUpdateInput, FunctionMasterUncheckedUpdateInput>
    /**
     * Choose, which FunctionMaster to update.
     */
    where: FunctionMasterWhereUniqueInput
  }

  /**
   * FunctionMaster updateMany
   */
  export type FunctionMasterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FunctionMasters.
     */
    data: XOR<FunctionMasterUpdateManyMutationInput, FunctionMasterUncheckedUpdateManyInput>
    /**
     * Filter which FunctionMasters to update
     */
    where?: FunctionMasterWhereInput
    /**
     * Limit how many FunctionMasters to update.
     */
    limit?: number
  }

  /**
   * FunctionMaster updateManyAndReturn
   */
  export type FunctionMasterUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * The data used to update FunctionMasters.
     */
    data: XOR<FunctionMasterUpdateManyMutationInput, FunctionMasterUncheckedUpdateManyInput>
    /**
     * Filter which FunctionMasters to update
     */
    where?: FunctionMasterWhereInput
    /**
     * Limit how many FunctionMasters to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FunctionMaster upsert
   */
  export type FunctionMasterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * The filter to search for the FunctionMaster to update in case it exists.
     */
    where: FunctionMasterWhereUniqueInput
    /**
     * In case the FunctionMaster found by the `where` argument doesn't exist, create a new FunctionMaster with this data.
     */
    create: XOR<FunctionMasterCreateInput, FunctionMasterUncheckedCreateInput>
    /**
     * In case the FunctionMaster was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FunctionMasterUpdateInput, FunctionMasterUncheckedUpdateInput>
  }

  /**
   * FunctionMaster delete
   */
  export type FunctionMasterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
    /**
     * Filter which FunctionMaster to delete.
     */
    where: FunctionMasterWhereUniqueInput
  }

  /**
   * FunctionMaster deleteMany
   */
  export type FunctionMasterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FunctionMasters to delete
     */
    where?: FunctionMasterWhereInput
    /**
     * Limit how many FunctionMasters to delete.
     */
    limit?: number
  }

  /**
   * FunctionMaster.cost_items
   */
  export type FunctionMaster$cost_itemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    where?: CostItemWhereInput
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    cursor?: CostItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * FunctionMaster without action
   */
  export type FunctionMasterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionMaster
     */
    select?: FunctionMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionMaster
     */
    omit?: FunctionMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionMasterInclude<ExtArgs> | null
  }


  /**
   * Model CostItem
   */

  export type AggregateCostItem = {
    _count: CostItemCountAggregateOutputType | null
    _min: CostItemMinAggregateOutputType | null
    _max: CostItemMaxAggregateOutputType | null
  }

  export type CostItemMinAggregateOutputType = {
    cost_item_id: string | null
    function_master_id: string | null
    mine_id: string | null
    name: string | null
    category: string | null
    created_at: Date | null
  }

  export type CostItemMaxAggregateOutputType = {
    cost_item_id: string | null
    function_master_id: string | null
    mine_id: string | null
    name: string | null
    category: string | null
    created_at: Date | null
  }

  export type CostItemCountAggregateOutputType = {
    cost_item_id: number
    function_master_id: number
    mine_id: number
    name: number
    category: number
    created_at: number
    _all: number
  }


  export type CostItemMinAggregateInputType = {
    cost_item_id?: true
    function_master_id?: true
    mine_id?: true
    name?: true
    category?: true
    created_at?: true
  }

  export type CostItemMaxAggregateInputType = {
    cost_item_id?: true
    function_master_id?: true
    mine_id?: true
    name?: true
    category?: true
    created_at?: true
  }

  export type CostItemCountAggregateInputType = {
    cost_item_id?: true
    function_master_id?: true
    mine_id?: true
    name?: true
    category?: true
    created_at?: true
    _all?: true
  }

  export type CostItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CostItem to aggregate.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CostItems
    **/
    _count?: true | CostItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CostItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CostItemMaxAggregateInputType
  }

  export type GetCostItemAggregateType<T extends CostItemAggregateArgs> = {
        [P in keyof T & keyof AggregateCostItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCostItem[P]>
      : GetScalarType<T[P], AggregateCostItem[P]>
  }




  export type CostItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CostItemWhereInput
    orderBy?: CostItemOrderByWithAggregationInput | CostItemOrderByWithAggregationInput[]
    by: CostItemScalarFieldEnum[] | CostItemScalarFieldEnum
    having?: CostItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CostItemCountAggregateInputType | true
    _min?: CostItemMinAggregateInputType
    _max?: CostItemMaxAggregateInputType
  }

  export type CostItemGroupByOutputType = {
    cost_item_id: string
    function_master_id: string
    mine_id: string
    name: string
    category: string | null
    created_at: Date
    _count: CostItemCountAggregateOutputType | null
    _min: CostItemMinAggregateOutputType | null
    _max: CostItemMaxAggregateOutputType | null
  }

  type GetCostItemGroupByPayload<T extends CostItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CostItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CostItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CostItemGroupByOutputType[P]>
            : GetScalarType<T[P], CostItemGroupByOutputType[P]>
        }
      >
    >


  export type CostItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cost_item_id?: boolean
    function_master_id?: boolean
    mine_id?: boolean
    name?: boolean
    category?: boolean
    created_at?: boolean
    function?: boolean | FunctionMasterDefaultArgs<ExtArgs>
    mine?: boolean | MineDefaultArgs<ExtArgs>
    inputs?: boolean | CostItem$inputsArgs<ExtArgs>
    results?: boolean | CostItem$resultsArgs<ExtArgs>
    dependencies?: boolean | CostItem$dependenciesArgs<ExtArgs>
    formulas?: boolean | CostItem$formulasArgs<ExtArgs>
    _count?: boolean | CostItemCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costItem"]>

  export type CostItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cost_item_id?: boolean
    function_master_id?: boolean
    mine_id?: boolean
    name?: boolean
    category?: boolean
    created_at?: boolean
    function?: boolean | FunctionMasterDefaultArgs<ExtArgs>
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costItem"]>

  export type CostItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cost_item_id?: boolean
    function_master_id?: boolean
    mine_id?: boolean
    name?: boolean
    category?: boolean
    created_at?: boolean
    function?: boolean | FunctionMasterDefaultArgs<ExtArgs>
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["costItem"]>

  export type CostItemSelectScalar = {
    cost_item_id?: boolean
    function_master_id?: boolean
    mine_id?: boolean
    name?: boolean
    category?: boolean
    created_at?: boolean
  }

  export type CostItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"cost_item_id" | "function_master_id" | "mine_id" | "name" | "category" | "created_at", ExtArgs["result"]["costItem"]>
  export type CostItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    function?: boolean | FunctionMasterDefaultArgs<ExtArgs>
    mine?: boolean | MineDefaultArgs<ExtArgs>
    inputs?: boolean | CostItem$inputsArgs<ExtArgs>
    results?: boolean | CostItem$resultsArgs<ExtArgs>
    dependencies?: boolean | CostItem$dependenciesArgs<ExtArgs>
    formulas?: boolean | CostItem$formulasArgs<ExtArgs>
    _count?: boolean | CostItemCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CostItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    function?: boolean | FunctionMasterDefaultArgs<ExtArgs>
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }
  export type CostItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    function?: boolean | FunctionMasterDefaultArgs<ExtArgs>
    mine?: boolean | MineDefaultArgs<ExtArgs>
  }

  export type $CostItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CostItem"
    objects: {
      function: Prisma.$FunctionMasterPayload<ExtArgs>
      mine: Prisma.$MinePayload<ExtArgs>
      inputs: Prisma.$CalculationInputPayload<ExtArgs>[]
      results: Prisma.$CalculationResultPayload<ExtArgs>[]
      dependencies: Prisma.$CalculationDependencyPayload<ExtArgs>[]
      formulas: Prisma.$CalculationFormulaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      cost_item_id: string
      function_master_id: string
      mine_id: string
      name: string
      category: string | null
      created_at: Date
    }, ExtArgs["result"]["costItem"]>
    composites: {}
  }

  type CostItemGetPayload<S extends boolean | null | undefined | CostItemDefaultArgs> = $Result.GetResult<Prisma.$CostItemPayload, S>

  type CostItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CostItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CostItemCountAggregateInputType | true
    }

  export interface CostItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CostItem'], meta: { name: 'CostItem' } }
    /**
     * Find zero or one CostItem that matches the filter.
     * @param {CostItemFindUniqueArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CostItemFindUniqueArgs>(args: SelectSubset<T, CostItemFindUniqueArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CostItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CostItemFindUniqueOrThrowArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CostItemFindUniqueOrThrowArgs>(args: SelectSubset<T, CostItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CostItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemFindFirstArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CostItemFindFirstArgs>(args?: SelectSubset<T, CostItemFindFirstArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CostItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemFindFirstOrThrowArgs} args - Arguments to find a CostItem
     * @example
     * // Get one CostItem
     * const costItem = await prisma.costItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CostItemFindFirstOrThrowArgs>(args?: SelectSubset<T, CostItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CostItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CostItems
     * const costItems = await prisma.costItem.findMany()
     * 
     * // Get first 10 CostItems
     * const costItems = await prisma.costItem.findMany({ take: 10 })
     * 
     * // Only select the `cost_item_id`
     * const costItemWithCost_item_idOnly = await prisma.costItem.findMany({ select: { cost_item_id: true } })
     * 
     */
    findMany<T extends CostItemFindManyArgs>(args?: SelectSubset<T, CostItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CostItem.
     * @param {CostItemCreateArgs} args - Arguments to create a CostItem.
     * @example
     * // Create one CostItem
     * const CostItem = await prisma.costItem.create({
     *   data: {
     *     // ... data to create a CostItem
     *   }
     * })
     * 
     */
    create<T extends CostItemCreateArgs>(args: SelectSubset<T, CostItemCreateArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CostItems.
     * @param {CostItemCreateManyArgs} args - Arguments to create many CostItems.
     * @example
     * // Create many CostItems
     * const costItem = await prisma.costItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CostItemCreateManyArgs>(args?: SelectSubset<T, CostItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CostItems and returns the data saved in the database.
     * @param {CostItemCreateManyAndReturnArgs} args - Arguments to create many CostItems.
     * @example
     * // Create many CostItems
     * const costItem = await prisma.costItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CostItems and only return the `cost_item_id`
     * const costItemWithCost_item_idOnly = await prisma.costItem.createManyAndReturn({
     *   select: { cost_item_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CostItemCreateManyAndReturnArgs>(args?: SelectSubset<T, CostItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CostItem.
     * @param {CostItemDeleteArgs} args - Arguments to delete one CostItem.
     * @example
     * // Delete one CostItem
     * const CostItem = await prisma.costItem.delete({
     *   where: {
     *     // ... filter to delete one CostItem
     *   }
     * })
     * 
     */
    delete<T extends CostItemDeleteArgs>(args: SelectSubset<T, CostItemDeleteArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CostItem.
     * @param {CostItemUpdateArgs} args - Arguments to update one CostItem.
     * @example
     * // Update one CostItem
     * const costItem = await prisma.costItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CostItemUpdateArgs>(args: SelectSubset<T, CostItemUpdateArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CostItems.
     * @param {CostItemDeleteManyArgs} args - Arguments to filter CostItems to delete.
     * @example
     * // Delete a few CostItems
     * const { count } = await prisma.costItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CostItemDeleteManyArgs>(args?: SelectSubset<T, CostItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CostItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CostItems
     * const costItem = await prisma.costItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CostItemUpdateManyArgs>(args: SelectSubset<T, CostItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CostItems and returns the data updated in the database.
     * @param {CostItemUpdateManyAndReturnArgs} args - Arguments to update many CostItems.
     * @example
     * // Update many CostItems
     * const costItem = await prisma.costItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CostItems and only return the `cost_item_id`
     * const costItemWithCost_item_idOnly = await prisma.costItem.updateManyAndReturn({
     *   select: { cost_item_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CostItemUpdateManyAndReturnArgs>(args: SelectSubset<T, CostItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CostItem.
     * @param {CostItemUpsertArgs} args - Arguments to update or create a CostItem.
     * @example
     * // Update or create a CostItem
     * const costItem = await prisma.costItem.upsert({
     *   create: {
     *     // ... data to create a CostItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CostItem we want to update
     *   }
     * })
     */
    upsert<T extends CostItemUpsertArgs>(args: SelectSubset<T, CostItemUpsertArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CostItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemCountArgs} args - Arguments to filter CostItems to count.
     * @example
     * // Count the number of CostItems
     * const count = await prisma.costItem.count({
     *   where: {
     *     // ... the filter for the CostItems we want to count
     *   }
     * })
    **/
    count<T extends CostItemCountArgs>(
      args?: Subset<T, CostItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CostItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CostItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CostItemAggregateArgs>(args: Subset<T, CostItemAggregateArgs>): Prisma.PrismaPromise<GetCostItemAggregateType<T>>

    /**
     * Group by CostItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CostItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CostItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CostItemGroupByArgs['orderBy'] }
        : { orderBy?: CostItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CostItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCostItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CostItem model
   */
  readonly fields: CostItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CostItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CostItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    function<T extends FunctionMasterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FunctionMasterDefaultArgs<ExtArgs>>): Prisma__FunctionMasterClient<$Result.GetResult<Prisma.$FunctionMasterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    mine<T extends MineDefaultArgs<ExtArgs> = {}>(args?: Subset<T, MineDefaultArgs<ExtArgs>>): Prisma__MineClient<$Result.GetResult<Prisma.$MinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    inputs<T extends CostItem$inputsArgs<ExtArgs> = {}>(args?: Subset<T, CostItem$inputsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    results<T extends CostItem$resultsArgs<ExtArgs> = {}>(args?: Subset<T, CostItem$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    dependencies<T extends CostItem$dependenciesArgs<ExtArgs> = {}>(args?: Subset<T, CostItem$dependenciesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    formulas<T extends CostItem$formulasArgs<ExtArgs> = {}>(args?: Subset<T, CostItem$formulasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CostItem model
   */
  interface CostItemFieldRefs {
    readonly cost_item_id: FieldRef<"CostItem", 'String'>
    readonly function_master_id: FieldRef<"CostItem", 'String'>
    readonly mine_id: FieldRef<"CostItem", 'String'>
    readonly name: FieldRef<"CostItem", 'String'>
    readonly category: FieldRef<"CostItem", 'String'>
    readonly created_at: FieldRef<"CostItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CostItem findUnique
   */
  export type CostItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem findUniqueOrThrow
   */
  export type CostItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem findFirst
   */
  export type CostItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CostItems.
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostItems.
     */
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * CostItem findFirstOrThrow
   */
  export type CostItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItem to fetch.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CostItems.
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostItems.
     */
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * CostItem findMany
   */
  export type CostItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter, which CostItems to fetch.
     */
    where?: CostItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CostItems to fetch.
     */
    orderBy?: CostItemOrderByWithRelationInput | CostItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CostItems.
     */
    cursor?: CostItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CostItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CostItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CostItems.
     */
    distinct?: CostItemScalarFieldEnum | CostItemScalarFieldEnum[]
  }

  /**
   * CostItem create
   */
  export type CostItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * The data needed to create a CostItem.
     */
    data: XOR<CostItemCreateInput, CostItemUncheckedCreateInput>
  }

  /**
   * CostItem createMany
   */
  export type CostItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CostItems.
     */
    data: CostItemCreateManyInput | CostItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CostItem createManyAndReturn
   */
  export type CostItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * The data used to create many CostItems.
     */
    data: CostItemCreateManyInput | CostItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CostItem update
   */
  export type CostItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * The data needed to update a CostItem.
     */
    data: XOR<CostItemUpdateInput, CostItemUncheckedUpdateInput>
    /**
     * Choose, which CostItem to update.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem updateMany
   */
  export type CostItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CostItems.
     */
    data: XOR<CostItemUpdateManyMutationInput, CostItemUncheckedUpdateManyInput>
    /**
     * Filter which CostItems to update
     */
    where?: CostItemWhereInput
    /**
     * Limit how many CostItems to update.
     */
    limit?: number
  }

  /**
   * CostItem updateManyAndReturn
   */
  export type CostItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * The data used to update CostItems.
     */
    data: XOR<CostItemUpdateManyMutationInput, CostItemUncheckedUpdateManyInput>
    /**
     * Filter which CostItems to update
     */
    where?: CostItemWhereInput
    /**
     * Limit how many CostItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CostItem upsert
   */
  export type CostItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * The filter to search for the CostItem to update in case it exists.
     */
    where: CostItemWhereUniqueInput
    /**
     * In case the CostItem found by the `where` argument doesn't exist, create a new CostItem with this data.
     */
    create: XOR<CostItemCreateInput, CostItemUncheckedCreateInput>
    /**
     * In case the CostItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CostItemUpdateInput, CostItemUncheckedUpdateInput>
  }

  /**
   * CostItem delete
   */
  export type CostItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
    /**
     * Filter which CostItem to delete.
     */
    where: CostItemWhereUniqueInput
  }

  /**
   * CostItem deleteMany
   */
  export type CostItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CostItems to delete
     */
    where?: CostItemWhereInput
    /**
     * Limit how many CostItems to delete.
     */
    limit?: number
  }

  /**
   * CostItem.inputs
   */
  export type CostItem$inputsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    where?: CalculationInputWhereInput
    orderBy?: CalculationInputOrderByWithRelationInput | CalculationInputOrderByWithRelationInput[]
    cursor?: CalculationInputWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CalculationInputScalarFieldEnum | CalculationInputScalarFieldEnum[]
  }

  /**
   * CostItem.results
   */
  export type CostItem$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    where?: CalculationResultWhereInput
    orderBy?: CalculationResultOrderByWithRelationInput | CalculationResultOrderByWithRelationInput[]
    cursor?: CalculationResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CalculationResultScalarFieldEnum | CalculationResultScalarFieldEnum[]
  }

  /**
   * CostItem.dependencies
   */
  export type CostItem$dependenciesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    where?: CalculationDependencyWhereInput
    orderBy?: CalculationDependencyOrderByWithRelationInput | CalculationDependencyOrderByWithRelationInput[]
    cursor?: CalculationDependencyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CalculationDependencyScalarFieldEnum | CalculationDependencyScalarFieldEnum[]
  }

  /**
   * CostItem.formulas
   */
  export type CostItem$formulasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    where?: CalculationFormulaWhereInput
    orderBy?: CalculationFormulaOrderByWithRelationInput | CalculationFormulaOrderByWithRelationInput[]
    cursor?: CalculationFormulaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CalculationFormulaScalarFieldEnum | CalculationFormulaScalarFieldEnum[]
  }

  /**
   * CostItem without action
   */
  export type CostItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CostItem
     */
    select?: CostItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CostItem
     */
    omit?: CostItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CostItemInclude<ExtArgs> | null
  }


  /**
   * Model CalculationNode
   */

  export type AggregateCalculationNode = {
    _count: CalculationNodeCountAggregateOutputType | null
    _min: CalculationNodeMinAggregateOutputType | null
    _max: CalculationNodeMaxAggregateOutputType | null
  }

  export type CalculationNodeMinAggregateOutputType = {
    node_id: string | null
    name: string | null
    node_type: string | null
  }

  export type CalculationNodeMaxAggregateOutputType = {
    node_id: string | null
    name: string | null
    node_type: string | null
  }

  export type CalculationNodeCountAggregateOutputType = {
    node_id: number
    name: number
    node_type: number
    _all: number
  }


  export type CalculationNodeMinAggregateInputType = {
    node_id?: true
    name?: true
    node_type?: true
  }

  export type CalculationNodeMaxAggregateInputType = {
    node_id?: true
    name?: true
    node_type?: true
  }

  export type CalculationNodeCountAggregateInputType = {
    node_id?: true
    name?: true
    node_type?: true
    _all?: true
  }

  export type CalculationNodeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationNode to aggregate.
     */
    where?: CalculationNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationNodes to fetch.
     */
    orderBy?: CalculationNodeOrderByWithRelationInput | CalculationNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CalculationNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CalculationNodes
    **/
    _count?: true | CalculationNodeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CalculationNodeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CalculationNodeMaxAggregateInputType
  }

  export type GetCalculationNodeAggregateType<T extends CalculationNodeAggregateArgs> = {
        [P in keyof T & keyof AggregateCalculationNode]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCalculationNode[P]>
      : GetScalarType<T[P], AggregateCalculationNode[P]>
  }




  export type CalculationNodeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationNodeWhereInput
    orderBy?: CalculationNodeOrderByWithAggregationInput | CalculationNodeOrderByWithAggregationInput[]
    by: CalculationNodeScalarFieldEnum[] | CalculationNodeScalarFieldEnum
    having?: CalculationNodeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CalculationNodeCountAggregateInputType | true
    _min?: CalculationNodeMinAggregateInputType
    _max?: CalculationNodeMaxAggregateInputType
  }

  export type CalculationNodeGroupByOutputType = {
    node_id: string
    name: string
    node_type: string
    _count: CalculationNodeCountAggregateOutputType | null
    _min: CalculationNodeMinAggregateOutputType | null
    _max: CalculationNodeMaxAggregateOutputType | null
  }

  type GetCalculationNodeGroupByPayload<T extends CalculationNodeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CalculationNodeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CalculationNodeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CalculationNodeGroupByOutputType[P]>
            : GetScalarType<T[P], CalculationNodeGroupByOutputType[P]>
        }
      >
    >


  export type CalculationNodeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    node_id?: boolean
    name?: boolean
    node_type?: boolean
    inputs?: boolean | CalculationNode$inputsArgs<ExtArgs>
    results?: boolean | CalculationNode$resultsArgs<ExtArgs>
    _count?: boolean | CalculationNodeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationNode"]>

  export type CalculationNodeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    node_id?: boolean
    name?: boolean
    node_type?: boolean
  }, ExtArgs["result"]["calculationNode"]>

  export type CalculationNodeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    node_id?: boolean
    name?: boolean
    node_type?: boolean
  }, ExtArgs["result"]["calculationNode"]>

  export type CalculationNodeSelectScalar = {
    node_id?: boolean
    name?: boolean
    node_type?: boolean
  }

  export type CalculationNodeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"node_id" | "name" | "node_type", ExtArgs["result"]["calculationNode"]>
  export type CalculationNodeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    inputs?: boolean | CalculationNode$inputsArgs<ExtArgs>
    results?: boolean | CalculationNode$resultsArgs<ExtArgs>
    _count?: boolean | CalculationNodeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CalculationNodeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CalculationNodeIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CalculationNodePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CalculationNode"
    objects: {
      inputs: Prisma.$CalculationInputPayload<ExtArgs>[]
      results: Prisma.$CalculationResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      node_id: string
      name: string
      node_type: string
    }, ExtArgs["result"]["calculationNode"]>
    composites: {}
  }

  type CalculationNodeGetPayload<S extends boolean | null | undefined | CalculationNodeDefaultArgs> = $Result.GetResult<Prisma.$CalculationNodePayload, S>

  type CalculationNodeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CalculationNodeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CalculationNodeCountAggregateInputType | true
    }

  export interface CalculationNodeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CalculationNode'], meta: { name: 'CalculationNode' } }
    /**
     * Find zero or one CalculationNode that matches the filter.
     * @param {CalculationNodeFindUniqueArgs} args - Arguments to find a CalculationNode
     * @example
     * // Get one CalculationNode
     * const calculationNode = await prisma.calculationNode.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CalculationNodeFindUniqueArgs>(args: SelectSubset<T, CalculationNodeFindUniqueArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CalculationNode that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CalculationNodeFindUniqueOrThrowArgs} args - Arguments to find a CalculationNode
     * @example
     * // Get one CalculationNode
     * const calculationNode = await prisma.calculationNode.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CalculationNodeFindUniqueOrThrowArgs>(args: SelectSubset<T, CalculationNodeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationNode that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationNodeFindFirstArgs} args - Arguments to find a CalculationNode
     * @example
     * // Get one CalculationNode
     * const calculationNode = await prisma.calculationNode.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CalculationNodeFindFirstArgs>(args?: SelectSubset<T, CalculationNodeFindFirstArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationNode that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationNodeFindFirstOrThrowArgs} args - Arguments to find a CalculationNode
     * @example
     * // Get one CalculationNode
     * const calculationNode = await prisma.calculationNode.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CalculationNodeFindFirstOrThrowArgs>(args?: SelectSubset<T, CalculationNodeFindFirstOrThrowArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CalculationNodes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationNodeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CalculationNodes
     * const calculationNodes = await prisma.calculationNode.findMany()
     * 
     * // Get first 10 CalculationNodes
     * const calculationNodes = await prisma.calculationNode.findMany({ take: 10 })
     * 
     * // Only select the `node_id`
     * const calculationNodeWithNode_idOnly = await prisma.calculationNode.findMany({ select: { node_id: true } })
     * 
     */
    findMany<T extends CalculationNodeFindManyArgs>(args?: SelectSubset<T, CalculationNodeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CalculationNode.
     * @param {CalculationNodeCreateArgs} args - Arguments to create a CalculationNode.
     * @example
     * // Create one CalculationNode
     * const CalculationNode = await prisma.calculationNode.create({
     *   data: {
     *     // ... data to create a CalculationNode
     *   }
     * })
     * 
     */
    create<T extends CalculationNodeCreateArgs>(args: SelectSubset<T, CalculationNodeCreateArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CalculationNodes.
     * @param {CalculationNodeCreateManyArgs} args - Arguments to create many CalculationNodes.
     * @example
     * // Create many CalculationNodes
     * const calculationNode = await prisma.calculationNode.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CalculationNodeCreateManyArgs>(args?: SelectSubset<T, CalculationNodeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CalculationNodes and returns the data saved in the database.
     * @param {CalculationNodeCreateManyAndReturnArgs} args - Arguments to create many CalculationNodes.
     * @example
     * // Create many CalculationNodes
     * const calculationNode = await prisma.calculationNode.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CalculationNodes and only return the `node_id`
     * const calculationNodeWithNode_idOnly = await prisma.calculationNode.createManyAndReturn({
     *   select: { node_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CalculationNodeCreateManyAndReturnArgs>(args?: SelectSubset<T, CalculationNodeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CalculationNode.
     * @param {CalculationNodeDeleteArgs} args - Arguments to delete one CalculationNode.
     * @example
     * // Delete one CalculationNode
     * const CalculationNode = await prisma.calculationNode.delete({
     *   where: {
     *     // ... filter to delete one CalculationNode
     *   }
     * })
     * 
     */
    delete<T extends CalculationNodeDeleteArgs>(args: SelectSubset<T, CalculationNodeDeleteArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CalculationNode.
     * @param {CalculationNodeUpdateArgs} args - Arguments to update one CalculationNode.
     * @example
     * // Update one CalculationNode
     * const calculationNode = await prisma.calculationNode.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CalculationNodeUpdateArgs>(args: SelectSubset<T, CalculationNodeUpdateArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CalculationNodes.
     * @param {CalculationNodeDeleteManyArgs} args - Arguments to filter CalculationNodes to delete.
     * @example
     * // Delete a few CalculationNodes
     * const { count } = await prisma.calculationNode.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CalculationNodeDeleteManyArgs>(args?: SelectSubset<T, CalculationNodeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationNodeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CalculationNodes
     * const calculationNode = await prisma.calculationNode.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CalculationNodeUpdateManyArgs>(args: SelectSubset<T, CalculationNodeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationNodes and returns the data updated in the database.
     * @param {CalculationNodeUpdateManyAndReturnArgs} args - Arguments to update many CalculationNodes.
     * @example
     * // Update many CalculationNodes
     * const calculationNode = await prisma.calculationNode.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CalculationNodes and only return the `node_id`
     * const calculationNodeWithNode_idOnly = await prisma.calculationNode.updateManyAndReturn({
     *   select: { node_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CalculationNodeUpdateManyAndReturnArgs>(args: SelectSubset<T, CalculationNodeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CalculationNode.
     * @param {CalculationNodeUpsertArgs} args - Arguments to update or create a CalculationNode.
     * @example
     * // Update or create a CalculationNode
     * const calculationNode = await prisma.calculationNode.upsert({
     *   create: {
     *     // ... data to create a CalculationNode
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CalculationNode we want to update
     *   }
     * })
     */
    upsert<T extends CalculationNodeUpsertArgs>(args: SelectSubset<T, CalculationNodeUpsertArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CalculationNodes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationNodeCountArgs} args - Arguments to filter CalculationNodes to count.
     * @example
     * // Count the number of CalculationNodes
     * const count = await prisma.calculationNode.count({
     *   where: {
     *     // ... the filter for the CalculationNodes we want to count
     *   }
     * })
    **/
    count<T extends CalculationNodeCountArgs>(
      args?: Subset<T, CalculationNodeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CalculationNodeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CalculationNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationNodeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CalculationNodeAggregateArgs>(args: Subset<T, CalculationNodeAggregateArgs>): Prisma.PrismaPromise<GetCalculationNodeAggregateType<T>>

    /**
     * Group by CalculationNode.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationNodeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CalculationNodeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CalculationNodeGroupByArgs['orderBy'] }
        : { orderBy?: CalculationNodeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CalculationNodeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCalculationNodeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CalculationNode model
   */
  readonly fields: CalculationNodeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CalculationNode.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CalculationNodeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    inputs<T extends CalculationNode$inputsArgs<ExtArgs> = {}>(args?: Subset<T, CalculationNode$inputsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    results<T extends CalculationNode$resultsArgs<ExtArgs> = {}>(args?: Subset<T, CalculationNode$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CalculationNode model
   */
  interface CalculationNodeFieldRefs {
    readonly node_id: FieldRef<"CalculationNode", 'String'>
    readonly name: FieldRef<"CalculationNode", 'String'>
    readonly node_type: FieldRef<"CalculationNode", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CalculationNode findUnique
   */
  export type CalculationNodeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * Filter, which CalculationNode to fetch.
     */
    where: CalculationNodeWhereUniqueInput
  }

  /**
   * CalculationNode findUniqueOrThrow
   */
  export type CalculationNodeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * Filter, which CalculationNode to fetch.
     */
    where: CalculationNodeWhereUniqueInput
  }

  /**
   * CalculationNode findFirst
   */
  export type CalculationNodeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * Filter, which CalculationNode to fetch.
     */
    where?: CalculationNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationNodes to fetch.
     */
    orderBy?: CalculationNodeOrderByWithRelationInput | CalculationNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationNodes.
     */
    cursor?: CalculationNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationNodes.
     */
    distinct?: CalculationNodeScalarFieldEnum | CalculationNodeScalarFieldEnum[]
  }

  /**
   * CalculationNode findFirstOrThrow
   */
  export type CalculationNodeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * Filter, which CalculationNode to fetch.
     */
    where?: CalculationNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationNodes to fetch.
     */
    orderBy?: CalculationNodeOrderByWithRelationInput | CalculationNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationNodes.
     */
    cursor?: CalculationNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationNodes.
     */
    distinct?: CalculationNodeScalarFieldEnum | CalculationNodeScalarFieldEnum[]
  }

  /**
   * CalculationNode findMany
   */
  export type CalculationNodeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * Filter, which CalculationNodes to fetch.
     */
    where?: CalculationNodeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationNodes to fetch.
     */
    orderBy?: CalculationNodeOrderByWithRelationInput | CalculationNodeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CalculationNodes.
     */
    cursor?: CalculationNodeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationNodes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationNodes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationNodes.
     */
    distinct?: CalculationNodeScalarFieldEnum | CalculationNodeScalarFieldEnum[]
  }

  /**
   * CalculationNode create
   */
  export type CalculationNodeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * The data needed to create a CalculationNode.
     */
    data: XOR<CalculationNodeCreateInput, CalculationNodeUncheckedCreateInput>
  }

  /**
   * CalculationNode createMany
   */
  export type CalculationNodeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CalculationNodes.
     */
    data: CalculationNodeCreateManyInput | CalculationNodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CalculationNode createManyAndReturn
   */
  export type CalculationNodeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * The data used to create many CalculationNodes.
     */
    data: CalculationNodeCreateManyInput | CalculationNodeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CalculationNode update
   */
  export type CalculationNodeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * The data needed to update a CalculationNode.
     */
    data: XOR<CalculationNodeUpdateInput, CalculationNodeUncheckedUpdateInput>
    /**
     * Choose, which CalculationNode to update.
     */
    where: CalculationNodeWhereUniqueInput
  }

  /**
   * CalculationNode updateMany
   */
  export type CalculationNodeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CalculationNodes.
     */
    data: XOR<CalculationNodeUpdateManyMutationInput, CalculationNodeUncheckedUpdateManyInput>
    /**
     * Filter which CalculationNodes to update
     */
    where?: CalculationNodeWhereInput
    /**
     * Limit how many CalculationNodes to update.
     */
    limit?: number
  }

  /**
   * CalculationNode updateManyAndReturn
   */
  export type CalculationNodeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * The data used to update CalculationNodes.
     */
    data: XOR<CalculationNodeUpdateManyMutationInput, CalculationNodeUncheckedUpdateManyInput>
    /**
     * Filter which CalculationNodes to update
     */
    where?: CalculationNodeWhereInput
    /**
     * Limit how many CalculationNodes to update.
     */
    limit?: number
  }

  /**
   * CalculationNode upsert
   */
  export type CalculationNodeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * The filter to search for the CalculationNode to update in case it exists.
     */
    where: CalculationNodeWhereUniqueInput
    /**
     * In case the CalculationNode found by the `where` argument doesn't exist, create a new CalculationNode with this data.
     */
    create: XOR<CalculationNodeCreateInput, CalculationNodeUncheckedCreateInput>
    /**
     * In case the CalculationNode was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CalculationNodeUpdateInput, CalculationNodeUncheckedUpdateInput>
  }

  /**
   * CalculationNode delete
   */
  export type CalculationNodeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
    /**
     * Filter which CalculationNode to delete.
     */
    where: CalculationNodeWhereUniqueInput
  }

  /**
   * CalculationNode deleteMany
   */
  export type CalculationNodeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationNodes to delete
     */
    where?: CalculationNodeWhereInput
    /**
     * Limit how many CalculationNodes to delete.
     */
    limit?: number
  }

  /**
   * CalculationNode.inputs
   */
  export type CalculationNode$inputsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    where?: CalculationInputWhereInput
    orderBy?: CalculationInputOrderByWithRelationInput | CalculationInputOrderByWithRelationInput[]
    cursor?: CalculationInputWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CalculationInputScalarFieldEnum | CalculationInputScalarFieldEnum[]
  }

  /**
   * CalculationNode.results
   */
  export type CalculationNode$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    where?: CalculationResultWhereInput
    orderBy?: CalculationResultOrderByWithRelationInput | CalculationResultOrderByWithRelationInput[]
    cursor?: CalculationResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CalculationResultScalarFieldEnum | CalculationResultScalarFieldEnum[]
  }

  /**
   * CalculationNode without action
   */
  export type CalculationNodeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationNode
     */
    select?: CalculationNodeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationNode
     */
    omit?: CalculationNodeOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationNodeInclude<ExtArgs> | null
  }


  /**
   * Model CalculationInput
   */

  export type AggregateCalculationInput = {
    _count: CalculationInputCountAggregateOutputType | null
    _avg: CalculationInputAvgAggregateOutputType | null
    _sum: CalculationInputSumAggregateOutputType | null
    _min: CalculationInputMinAggregateOutputType | null
    _max: CalculationInputMaxAggregateOutputType | null
  }

  export type CalculationInputAvgAggregateOutputType = {
    input_value: number | null
  }

  export type CalculationInputSumAggregateOutputType = {
    input_value: number | null
  }

  export type CalculationInputMinAggregateOutputType = {
    id: string | null
    cost_item_id: string | null
    node_id: string | null
    run_id: string | null
    input_value: number | null
  }

  export type CalculationInputMaxAggregateOutputType = {
    id: string | null
    cost_item_id: string | null
    node_id: string | null
    run_id: string | null
    input_value: number | null
  }

  export type CalculationInputCountAggregateOutputType = {
    id: number
    cost_item_id: number
    node_id: number
    run_id: number
    input_value: number
    _all: number
  }


  export type CalculationInputAvgAggregateInputType = {
    input_value?: true
  }

  export type CalculationInputSumAggregateInputType = {
    input_value?: true
  }

  export type CalculationInputMinAggregateInputType = {
    id?: true
    cost_item_id?: true
    node_id?: true
    run_id?: true
    input_value?: true
  }

  export type CalculationInputMaxAggregateInputType = {
    id?: true
    cost_item_id?: true
    node_id?: true
    run_id?: true
    input_value?: true
  }

  export type CalculationInputCountAggregateInputType = {
    id?: true
    cost_item_id?: true
    node_id?: true
    run_id?: true
    input_value?: true
    _all?: true
  }

  export type CalculationInputAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationInput to aggregate.
     */
    where?: CalculationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationInputs to fetch.
     */
    orderBy?: CalculationInputOrderByWithRelationInput | CalculationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CalculationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CalculationInputs
    **/
    _count?: true | CalculationInputCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CalculationInputAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CalculationInputSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CalculationInputMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CalculationInputMaxAggregateInputType
  }

  export type GetCalculationInputAggregateType<T extends CalculationInputAggregateArgs> = {
        [P in keyof T & keyof AggregateCalculationInput]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCalculationInput[P]>
      : GetScalarType<T[P], AggregateCalculationInput[P]>
  }




  export type CalculationInputGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationInputWhereInput
    orderBy?: CalculationInputOrderByWithAggregationInput | CalculationInputOrderByWithAggregationInput[]
    by: CalculationInputScalarFieldEnum[] | CalculationInputScalarFieldEnum
    having?: CalculationInputScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CalculationInputCountAggregateInputType | true
    _avg?: CalculationInputAvgAggregateInputType
    _sum?: CalculationInputSumAggregateInputType
    _min?: CalculationInputMinAggregateInputType
    _max?: CalculationInputMaxAggregateInputType
  }

  export type CalculationInputGroupByOutputType = {
    id: string
    cost_item_id: string
    node_id: string
    run_id: string | null
    input_value: number
    _count: CalculationInputCountAggregateOutputType | null
    _avg: CalculationInputAvgAggregateOutputType | null
    _sum: CalculationInputSumAggregateOutputType | null
    _min: CalculationInputMinAggregateOutputType | null
    _max: CalculationInputMaxAggregateOutputType | null
  }

  type GetCalculationInputGroupByPayload<T extends CalculationInputGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CalculationInputGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CalculationInputGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CalculationInputGroupByOutputType[P]>
            : GetScalarType<T[P], CalculationInputGroupByOutputType[P]>
        }
      >
    >


  export type CalculationInputSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cost_item_id?: boolean
    node_id?: boolean
    run_id?: boolean
    input_value?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationInput"]>

  export type CalculationInputSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cost_item_id?: boolean
    node_id?: boolean
    run_id?: boolean
    input_value?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationInput"]>

  export type CalculationInputSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cost_item_id?: boolean
    node_id?: boolean
    run_id?: boolean
    input_value?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationInput"]>

  export type CalculationInputSelectScalar = {
    id?: boolean
    cost_item_id?: boolean
    node_id?: boolean
    run_id?: boolean
    input_value?: boolean
  }

  export type CalculationInputOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "cost_item_id" | "node_id" | "run_id" | "input_value", ExtArgs["result"]["calculationInput"]>
  export type CalculationInputInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
  }
  export type CalculationInputIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
  }
  export type CalculationInputIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
  }

  export type $CalculationInputPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CalculationInput"
    objects: {
      cost_item: Prisma.$CostItemPayload<ExtArgs>
      node: Prisma.$CalculationNodePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      cost_item_id: string
      node_id: string
      run_id: string | null
      input_value: number
    }, ExtArgs["result"]["calculationInput"]>
    composites: {}
  }

  type CalculationInputGetPayload<S extends boolean | null | undefined | CalculationInputDefaultArgs> = $Result.GetResult<Prisma.$CalculationInputPayload, S>

  type CalculationInputCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CalculationInputFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CalculationInputCountAggregateInputType | true
    }

  export interface CalculationInputDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CalculationInput'], meta: { name: 'CalculationInput' } }
    /**
     * Find zero or one CalculationInput that matches the filter.
     * @param {CalculationInputFindUniqueArgs} args - Arguments to find a CalculationInput
     * @example
     * // Get one CalculationInput
     * const calculationInput = await prisma.calculationInput.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CalculationInputFindUniqueArgs>(args: SelectSubset<T, CalculationInputFindUniqueArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CalculationInput that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CalculationInputFindUniqueOrThrowArgs} args - Arguments to find a CalculationInput
     * @example
     * // Get one CalculationInput
     * const calculationInput = await prisma.calculationInput.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CalculationInputFindUniqueOrThrowArgs>(args: SelectSubset<T, CalculationInputFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationInput that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationInputFindFirstArgs} args - Arguments to find a CalculationInput
     * @example
     * // Get one CalculationInput
     * const calculationInput = await prisma.calculationInput.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CalculationInputFindFirstArgs>(args?: SelectSubset<T, CalculationInputFindFirstArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationInput that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationInputFindFirstOrThrowArgs} args - Arguments to find a CalculationInput
     * @example
     * // Get one CalculationInput
     * const calculationInput = await prisma.calculationInput.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CalculationInputFindFirstOrThrowArgs>(args?: SelectSubset<T, CalculationInputFindFirstOrThrowArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CalculationInputs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationInputFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CalculationInputs
     * const calculationInputs = await prisma.calculationInput.findMany()
     * 
     * // Get first 10 CalculationInputs
     * const calculationInputs = await prisma.calculationInput.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const calculationInputWithIdOnly = await prisma.calculationInput.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CalculationInputFindManyArgs>(args?: SelectSubset<T, CalculationInputFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CalculationInput.
     * @param {CalculationInputCreateArgs} args - Arguments to create a CalculationInput.
     * @example
     * // Create one CalculationInput
     * const CalculationInput = await prisma.calculationInput.create({
     *   data: {
     *     // ... data to create a CalculationInput
     *   }
     * })
     * 
     */
    create<T extends CalculationInputCreateArgs>(args: SelectSubset<T, CalculationInputCreateArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CalculationInputs.
     * @param {CalculationInputCreateManyArgs} args - Arguments to create many CalculationInputs.
     * @example
     * // Create many CalculationInputs
     * const calculationInput = await prisma.calculationInput.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CalculationInputCreateManyArgs>(args?: SelectSubset<T, CalculationInputCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CalculationInputs and returns the data saved in the database.
     * @param {CalculationInputCreateManyAndReturnArgs} args - Arguments to create many CalculationInputs.
     * @example
     * // Create many CalculationInputs
     * const calculationInput = await prisma.calculationInput.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CalculationInputs and only return the `id`
     * const calculationInputWithIdOnly = await prisma.calculationInput.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CalculationInputCreateManyAndReturnArgs>(args?: SelectSubset<T, CalculationInputCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CalculationInput.
     * @param {CalculationInputDeleteArgs} args - Arguments to delete one CalculationInput.
     * @example
     * // Delete one CalculationInput
     * const CalculationInput = await prisma.calculationInput.delete({
     *   where: {
     *     // ... filter to delete one CalculationInput
     *   }
     * })
     * 
     */
    delete<T extends CalculationInputDeleteArgs>(args: SelectSubset<T, CalculationInputDeleteArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CalculationInput.
     * @param {CalculationInputUpdateArgs} args - Arguments to update one CalculationInput.
     * @example
     * // Update one CalculationInput
     * const calculationInput = await prisma.calculationInput.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CalculationInputUpdateArgs>(args: SelectSubset<T, CalculationInputUpdateArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CalculationInputs.
     * @param {CalculationInputDeleteManyArgs} args - Arguments to filter CalculationInputs to delete.
     * @example
     * // Delete a few CalculationInputs
     * const { count } = await prisma.calculationInput.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CalculationInputDeleteManyArgs>(args?: SelectSubset<T, CalculationInputDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationInputs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationInputUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CalculationInputs
     * const calculationInput = await prisma.calculationInput.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CalculationInputUpdateManyArgs>(args: SelectSubset<T, CalculationInputUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationInputs and returns the data updated in the database.
     * @param {CalculationInputUpdateManyAndReturnArgs} args - Arguments to update many CalculationInputs.
     * @example
     * // Update many CalculationInputs
     * const calculationInput = await prisma.calculationInput.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CalculationInputs and only return the `id`
     * const calculationInputWithIdOnly = await prisma.calculationInput.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CalculationInputUpdateManyAndReturnArgs>(args: SelectSubset<T, CalculationInputUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CalculationInput.
     * @param {CalculationInputUpsertArgs} args - Arguments to update or create a CalculationInput.
     * @example
     * // Update or create a CalculationInput
     * const calculationInput = await prisma.calculationInput.upsert({
     *   create: {
     *     // ... data to create a CalculationInput
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CalculationInput we want to update
     *   }
     * })
     */
    upsert<T extends CalculationInputUpsertArgs>(args: SelectSubset<T, CalculationInputUpsertArgs<ExtArgs>>): Prisma__CalculationInputClient<$Result.GetResult<Prisma.$CalculationInputPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CalculationInputs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationInputCountArgs} args - Arguments to filter CalculationInputs to count.
     * @example
     * // Count the number of CalculationInputs
     * const count = await prisma.calculationInput.count({
     *   where: {
     *     // ... the filter for the CalculationInputs we want to count
     *   }
     * })
    **/
    count<T extends CalculationInputCountArgs>(
      args?: Subset<T, CalculationInputCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CalculationInputCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CalculationInput.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationInputAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CalculationInputAggregateArgs>(args: Subset<T, CalculationInputAggregateArgs>): Prisma.PrismaPromise<GetCalculationInputAggregateType<T>>

    /**
     * Group by CalculationInput.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationInputGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CalculationInputGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CalculationInputGroupByArgs['orderBy'] }
        : { orderBy?: CalculationInputGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CalculationInputGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCalculationInputGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CalculationInput model
   */
  readonly fields: CalculationInputFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CalculationInput.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CalculationInputClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cost_item<T extends CostItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CostItemDefaultArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    node<T extends CalculationNodeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CalculationNodeDefaultArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CalculationInput model
   */
  interface CalculationInputFieldRefs {
    readonly id: FieldRef<"CalculationInput", 'String'>
    readonly cost_item_id: FieldRef<"CalculationInput", 'String'>
    readonly node_id: FieldRef<"CalculationInput", 'String'>
    readonly run_id: FieldRef<"CalculationInput", 'String'>
    readonly input_value: FieldRef<"CalculationInput", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * CalculationInput findUnique
   */
  export type CalculationInputFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * Filter, which CalculationInput to fetch.
     */
    where: CalculationInputWhereUniqueInput
  }

  /**
   * CalculationInput findUniqueOrThrow
   */
  export type CalculationInputFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * Filter, which CalculationInput to fetch.
     */
    where: CalculationInputWhereUniqueInput
  }

  /**
   * CalculationInput findFirst
   */
  export type CalculationInputFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * Filter, which CalculationInput to fetch.
     */
    where?: CalculationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationInputs to fetch.
     */
    orderBy?: CalculationInputOrderByWithRelationInput | CalculationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationInputs.
     */
    cursor?: CalculationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationInputs.
     */
    distinct?: CalculationInputScalarFieldEnum | CalculationInputScalarFieldEnum[]
  }

  /**
   * CalculationInput findFirstOrThrow
   */
  export type CalculationInputFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * Filter, which CalculationInput to fetch.
     */
    where?: CalculationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationInputs to fetch.
     */
    orderBy?: CalculationInputOrderByWithRelationInput | CalculationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationInputs.
     */
    cursor?: CalculationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationInputs.
     */
    distinct?: CalculationInputScalarFieldEnum | CalculationInputScalarFieldEnum[]
  }

  /**
   * CalculationInput findMany
   */
  export type CalculationInputFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * Filter, which CalculationInputs to fetch.
     */
    where?: CalculationInputWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationInputs to fetch.
     */
    orderBy?: CalculationInputOrderByWithRelationInput | CalculationInputOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CalculationInputs.
     */
    cursor?: CalculationInputWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationInputs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationInputs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationInputs.
     */
    distinct?: CalculationInputScalarFieldEnum | CalculationInputScalarFieldEnum[]
  }

  /**
   * CalculationInput create
   */
  export type CalculationInputCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * The data needed to create a CalculationInput.
     */
    data: XOR<CalculationInputCreateInput, CalculationInputUncheckedCreateInput>
  }

  /**
   * CalculationInput createMany
   */
  export type CalculationInputCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CalculationInputs.
     */
    data: CalculationInputCreateManyInput | CalculationInputCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CalculationInput createManyAndReturn
   */
  export type CalculationInputCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * The data used to create many CalculationInputs.
     */
    data: CalculationInputCreateManyInput | CalculationInputCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationInput update
   */
  export type CalculationInputUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * The data needed to update a CalculationInput.
     */
    data: XOR<CalculationInputUpdateInput, CalculationInputUncheckedUpdateInput>
    /**
     * Choose, which CalculationInput to update.
     */
    where: CalculationInputWhereUniqueInput
  }

  /**
   * CalculationInput updateMany
   */
  export type CalculationInputUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CalculationInputs.
     */
    data: XOR<CalculationInputUpdateManyMutationInput, CalculationInputUncheckedUpdateManyInput>
    /**
     * Filter which CalculationInputs to update
     */
    where?: CalculationInputWhereInput
    /**
     * Limit how many CalculationInputs to update.
     */
    limit?: number
  }

  /**
   * CalculationInput updateManyAndReturn
   */
  export type CalculationInputUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * The data used to update CalculationInputs.
     */
    data: XOR<CalculationInputUpdateManyMutationInput, CalculationInputUncheckedUpdateManyInput>
    /**
     * Filter which CalculationInputs to update
     */
    where?: CalculationInputWhereInput
    /**
     * Limit how many CalculationInputs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationInput upsert
   */
  export type CalculationInputUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * The filter to search for the CalculationInput to update in case it exists.
     */
    where: CalculationInputWhereUniqueInput
    /**
     * In case the CalculationInput found by the `where` argument doesn't exist, create a new CalculationInput with this data.
     */
    create: XOR<CalculationInputCreateInput, CalculationInputUncheckedCreateInput>
    /**
     * In case the CalculationInput was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CalculationInputUpdateInput, CalculationInputUncheckedUpdateInput>
  }

  /**
   * CalculationInput delete
   */
  export type CalculationInputDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
    /**
     * Filter which CalculationInput to delete.
     */
    where: CalculationInputWhereUniqueInput
  }

  /**
   * CalculationInput deleteMany
   */
  export type CalculationInputDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationInputs to delete
     */
    where?: CalculationInputWhereInput
    /**
     * Limit how many CalculationInputs to delete.
     */
    limit?: number
  }

  /**
   * CalculationInput without action
   */
  export type CalculationInputDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationInput
     */
    select?: CalculationInputSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationInput
     */
    omit?: CalculationInputOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationInputInclude<ExtArgs> | null
  }


  /**
   * Model PhaseMaster
   */

  export type AggregatePhaseMaster = {
    _count: PhaseMasterCountAggregateOutputType | null
    _min: PhaseMasterMinAggregateOutputType | null
    _max: PhaseMasterMaxAggregateOutputType | null
  }

  export type PhaseMasterMinAggregateOutputType = {
    phase_master_id: string | null
    name: string | null
  }

  export type PhaseMasterMaxAggregateOutputType = {
    phase_master_id: string | null
    name: string | null
  }

  export type PhaseMasterCountAggregateOutputType = {
    phase_master_id: number
    name: number
    _all: number
  }


  export type PhaseMasterMinAggregateInputType = {
    phase_master_id?: true
    name?: true
  }

  export type PhaseMasterMaxAggregateInputType = {
    phase_master_id?: true
    name?: true
  }

  export type PhaseMasterCountAggregateInputType = {
    phase_master_id?: true
    name?: true
    _all?: true
  }

  export type PhaseMasterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PhaseMaster to aggregate.
     */
    where?: PhaseMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhaseMasters to fetch.
     */
    orderBy?: PhaseMasterOrderByWithRelationInput | PhaseMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PhaseMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhaseMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhaseMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PhaseMasters
    **/
    _count?: true | PhaseMasterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PhaseMasterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PhaseMasterMaxAggregateInputType
  }

  export type GetPhaseMasterAggregateType<T extends PhaseMasterAggregateArgs> = {
        [P in keyof T & keyof AggregatePhaseMaster]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePhaseMaster[P]>
      : GetScalarType<T[P], AggregatePhaseMaster[P]>
  }




  export type PhaseMasterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PhaseMasterWhereInput
    orderBy?: PhaseMasterOrderByWithAggregationInput | PhaseMasterOrderByWithAggregationInput[]
    by: PhaseMasterScalarFieldEnum[] | PhaseMasterScalarFieldEnum
    having?: PhaseMasterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PhaseMasterCountAggregateInputType | true
    _min?: PhaseMasterMinAggregateInputType
    _max?: PhaseMasterMaxAggregateInputType
  }

  export type PhaseMasterGroupByOutputType = {
    phase_master_id: string
    name: string
    _count: PhaseMasterCountAggregateOutputType | null
    _min: PhaseMasterMinAggregateOutputType | null
    _max: PhaseMasterMaxAggregateOutputType | null
  }

  type GetPhaseMasterGroupByPayload<T extends PhaseMasterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PhaseMasterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PhaseMasterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PhaseMasterGroupByOutputType[P]>
            : GetScalarType<T[P], PhaseMasterGroupByOutputType[P]>
        }
      >
    >


  export type PhaseMasterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    phase_master_id?: boolean
    name?: boolean
    results?: boolean | PhaseMaster$resultsArgs<ExtArgs>
    _count?: boolean | PhaseMasterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["phaseMaster"]>

  export type PhaseMasterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    phase_master_id?: boolean
    name?: boolean
  }, ExtArgs["result"]["phaseMaster"]>

  export type PhaseMasterSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    phase_master_id?: boolean
    name?: boolean
  }, ExtArgs["result"]["phaseMaster"]>

  export type PhaseMasterSelectScalar = {
    phase_master_id?: boolean
    name?: boolean
  }

  export type PhaseMasterOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"phase_master_id" | "name", ExtArgs["result"]["phaseMaster"]>
  export type PhaseMasterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | PhaseMaster$resultsArgs<ExtArgs>
    _count?: boolean | PhaseMasterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PhaseMasterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PhaseMasterIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PhaseMasterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PhaseMaster"
    objects: {
      results: Prisma.$CalculationResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      phase_master_id: string
      name: string
    }, ExtArgs["result"]["phaseMaster"]>
    composites: {}
  }

  type PhaseMasterGetPayload<S extends boolean | null | undefined | PhaseMasterDefaultArgs> = $Result.GetResult<Prisma.$PhaseMasterPayload, S>

  type PhaseMasterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PhaseMasterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PhaseMasterCountAggregateInputType | true
    }

  export interface PhaseMasterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PhaseMaster'], meta: { name: 'PhaseMaster' } }
    /**
     * Find zero or one PhaseMaster that matches the filter.
     * @param {PhaseMasterFindUniqueArgs} args - Arguments to find a PhaseMaster
     * @example
     * // Get one PhaseMaster
     * const phaseMaster = await prisma.phaseMaster.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PhaseMasterFindUniqueArgs>(args: SelectSubset<T, PhaseMasterFindUniqueArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PhaseMaster that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PhaseMasterFindUniqueOrThrowArgs} args - Arguments to find a PhaseMaster
     * @example
     * // Get one PhaseMaster
     * const phaseMaster = await prisma.phaseMaster.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PhaseMasterFindUniqueOrThrowArgs>(args: SelectSubset<T, PhaseMasterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PhaseMaster that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhaseMasterFindFirstArgs} args - Arguments to find a PhaseMaster
     * @example
     * // Get one PhaseMaster
     * const phaseMaster = await prisma.phaseMaster.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PhaseMasterFindFirstArgs>(args?: SelectSubset<T, PhaseMasterFindFirstArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PhaseMaster that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhaseMasterFindFirstOrThrowArgs} args - Arguments to find a PhaseMaster
     * @example
     * // Get one PhaseMaster
     * const phaseMaster = await prisma.phaseMaster.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PhaseMasterFindFirstOrThrowArgs>(args?: SelectSubset<T, PhaseMasterFindFirstOrThrowArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PhaseMasters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhaseMasterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PhaseMasters
     * const phaseMasters = await prisma.phaseMaster.findMany()
     * 
     * // Get first 10 PhaseMasters
     * const phaseMasters = await prisma.phaseMaster.findMany({ take: 10 })
     * 
     * // Only select the `phase_master_id`
     * const phaseMasterWithPhase_master_idOnly = await prisma.phaseMaster.findMany({ select: { phase_master_id: true } })
     * 
     */
    findMany<T extends PhaseMasterFindManyArgs>(args?: SelectSubset<T, PhaseMasterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PhaseMaster.
     * @param {PhaseMasterCreateArgs} args - Arguments to create a PhaseMaster.
     * @example
     * // Create one PhaseMaster
     * const PhaseMaster = await prisma.phaseMaster.create({
     *   data: {
     *     // ... data to create a PhaseMaster
     *   }
     * })
     * 
     */
    create<T extends PhaseMasterCreateArgs>(args: SelectSubset<T, PhaseMasterCreateArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PhaseMasters.
     * @param {PhaseMasterCreateManyArgs} args - Arguments to create many PhaseMasters.
     * @example
     * // Create many PhaseMasters
     * const phaseMaster = await prisma.phaseMaster.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PhaseMasterCreateManyArgs>(args?: SelectSubset<T, PhaseMasterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PhaseMasters and returns the data saved in the database.
     * @param {PhaseMasterCreateManyAndReturnArgs} args - Arguments to create many PhaseMasters.
     * @example
     * // Create many PhaseMasters
     * const phaseMaster = await prisma.phaseMaster.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PhaseMasters and only return the `phase_master_id`
     * const phaseMasterWithPhase_master_idOnly = await prisma.phaseMaster.createManyAndReturn({
     *   select: { phase_master_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PhaseMasterCreateManyAndReturnArgs>(args?: SelectSubset<T, PhaseMasterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PhaseMaster.
     * @param {PhaseMasterDeleteArgs} args - Arguments to delete one PhaseMaster.
     * @example
     * // Delete one PhaseMaster
     * const PhaseMaster = await prisma.phaseMaster.delete({
     *   where: {
     *     // ... filter to delete one PhaseMaster
     *   }
     * })
     * 
     */
    delete<T extends PhaseMasterDeleteArgs>(args: SelectSubset<T, PhaseMasterDeleteArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PhaseMaster.
     * @param {PhaseMasterUpdateArgs} args - Arguments to update one PhaseMaster.
     * @example
     * // Update one PhaseMaster
     * const phaseMaster = await prisma.phaseMaster.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PhaseMasterUpdateArgs>(args: SelectSubset<T, PhaseMasterUpdateArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PhaseMasters.
     * @param {PhaseMasterDeleteManyArgs} args - Arguments to filter PhaseMasters to delete.
     * @example
     * // Delete a few PhaseMasters
     * const { count } = await prisma.phaseMaster.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PhaseMasterDeleteManyArgs>(args?: SelectSubset<T, PhaseMasterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PhaseMasters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhaseMasterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PhaseMasters
     * const phaseMaster = await prisma.phaseMaster.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PhaseMasterUpdateManyArgs>(args: SelectSubset<T, PhaseMasterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PhaseMasters and returns the data updated in the database.
     * @param {PhaseMasterUpdateManyAndReturnArgs} args - Arguments to update many PhaseMasters.
     * @example
     * // Update many PhaseMasters
     * const phaseMaster = await prisma.phaseMaster.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PhaseMasters and only return the `phase_master_id`
     * const phaseMasterWithPhase_master_idOnly = await prisma.phaseMaster.updateManyAndReturn({
     *   select: { phase_master_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PhaseMasterUpdateManyAndReturnArgs>(args: SelectSubset<T, PhaseMasterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PhaseMaster.
     * @param {PhaseMasterUpsertArgs} args - Arguments to update or create a PhaseMaster.
     * @example
     * // Update or create a PhaseMaster
     * const phaseMaster = await prisma.phaseMaster.upsert({
     *   create: {
     *     // ... data to create a PhaseMaster
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PhaseMaster we want to update
     *   }
     * })
     */
    upsert<T extends PhaseMasterUpsertArgs>(args: SelectSubset<T, PhaseMasterUpsertArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PhaseMasters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhaseMasterCountArgs} args - Arguments to filter PhaseMasters to count.
     * @example
     * // Count the number of PhaseMasters
     * const count = await prisma.phaseMaster.count({
     *   where: {
     *     // ... the filter for the PhaseMasters we want to count
     *   }
     * })
    **/
    count<T extends PhaseMasterCountArgs>(
      args?: Subset<T, PhaseMasterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PhaseMasterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PhaseMaster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhaseMasterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PhaseMasterAggregateArgs>(args: Subset<T, PhaseMasterAggregateArgs>): Prisma.PrismaPromise<GetPhaseMasterAggregateType<T>>

    /**
     * Group by PhaseMaster.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PhaseMasterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PhaseMasterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PhaseMasterGroupByArgs['orderBy'] }
        : { orderBy?: PhaseMasterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PhaseMasterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPhaseMasterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PhaseMaster model
   */
  readonly fields: PhaseMasterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PhaseMaster.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PhaseMasterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    results<T extends PhaseMaster$resultsArgs<ExtArgs> = {}>(args?: Subset<T, PhaseMaster$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PhaseMaster model
   */
  interface PhaseMasterFieldRefs {
    readonly phase_master_id: FieldRef<"PhaseMaster", 'String'>
    readonly name: FieldRef<"PhaseMaster", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PhaseMaster findUnique
   */
  export type PhaseMasterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * Filter, which PhaseMaster to fetch.
     */
    where: PhaseMasterWhereUniqueInput
  }

  /**
   * PhaseMaster findUniqueOrThrow
   */
  export type PhaseMasterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * Filter, which PhaseMaster to fetch.
     */
    where: PhaseMasterWhereUniqueInput
  }

  /**
   * PhaseMaster findFirst
   */
  export type PhaseMasterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * Filter, which PhaseMaster to fetch.
     */
    where?: PhaseMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhaseMasters to fetch.
     */
    orderBy?: PhaseMasterOrderByWithRelationInput | PhaseMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PhaseMasters.
     */
    cursor?: PhaseMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhaseMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhaseMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PhaseMasters.
     */
    distinct?: PhaseMasterScalarFieldEnum | PhaseMasterScalarFieldEnum[]
  }

  /**
   * PhaseMaster findFirstOrThrow
   */
  export type PhaseMasterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * Filter, which PhaseMaster to fetch.
     */
    where?: PhaseMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhaseMasters to fetch.
     */
    orderBy?: PhaseMasterOrderByWithRelationInput | PhaseMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PhaseMasters.
     */
    cursor?: PhaseMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhaseMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhaseMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PhaseMasters.
     */
    distinct?: PhaseMasterScalarFieldEnum | PhaseMasterScalarFieldEnum[]
  }

  /**
   * PhaseMaster findMany
   */
  export type PhaseMasterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * Filter, which PhaseMasters to fetch.
     */
    where?: PhaseMasterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PhaseMasters to fetch.
     */
    orderBy?: PhaseMasterOrderByWithRelationInput | PhaseMasterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PhaseMasters.
     */
    cursor?: PhaseMasterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PhaseMasters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PhaseMasters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PhaseMasters.
     */
    distinct?: PhaseMasterScalarFieldEnum | PhaseMasterScalarFieldEnum[]
  }

  /**
   * PhaseMaster create
   */
  export type PhaseMasterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * The data needed to create a PhaseMaster.
     */
    data: XOR<PhaseMasterCreateInput, PhaseMasterUncheckedCreateInput>
  }

  /**
   * PhaseMaster createMany
   */
  export type PhaseMasterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PhaseMasters.
     */
    data: PhaseMasterCreateManyInput | PhaseMasterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PhaseMaster createManyAndReturn
   */
  export type PhaseMasterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * The data used to create many PhaseMasters.
     */
    data: PhaseMasterCreateManyInput | PhaseMasterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PhaseMaster update
   */
  export type PhaseMasterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * The data needed to update a PhaseMaster.
     */
    data: XOR<PhaseMasterUpdateInput, PhaseMasterUncheckedUpdateInput>
    /**
     * Choose, which PhaseMaster to update.
     */
    where: PhaseMasterWhereUniqueInput
  }

  /**
   * PhaseMaster updateMany
   */
  export type PhaseMasterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PhaseMasters.
     */
    data: XOR<PhaseMasterUpdateManyMutationInput, PhaseMasterUncheckedUpdateManyInput>
    /**
     * Filter which PhaseMasters to update
     */
    where?: PhaseMasterWhereInput
    /**
     * Limit how many PhaseMasters to update.
     */
    limit?: number
  }

  /**
   * PhaseMaster updateManyAndReturn
   */
  export type PhaseMasterUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * The data used to update PhaseMasters.
     */
    data: XOR<PhaseMasterUpdateManyMutationInput, PhaseMasterUncheckedUpdateManyInput>
    /**
     * Filter which PhaseMasters to update
     */
    where?: PhaseMasterWhereInput
    /**
     * Limit how many PhaseMasters to update.
     */
    limit?: number
  }

  /**
   * PhaseMaster upsert
   */
  export type PhaseMasterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * The filter to search for the PhaseMaster to update in case it exists.
     */
    where: PhaseMasterWhereUniqueInput
    /**
     * In case the PhaseMaster found by the `where` argument doesn't exist, create a new PhaseMaster with this data.
     */
    create: XOR<PhaseMasterCreateInput, PhaseMasterUncheckedCreateInput>
    /**
     * In case the PhaseMaster was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PhaseMasterUpdateInput, PhaseMasterUncheckedUpdateInput>
  }

  /**
   * PhaseMaster delete
   */
  export type PhaseMasterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    /**
     * Filter which PhaseMaster to delete.
     */
    where: PhaseMasterWhereUniqueInput
  }

  /**
   * PhaseMaster deleteMany
   */
  export type PhaseMasterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PhaseMasters to delete
     */
    where?: PhaseMasterWhereInput
    /**
     * Limit how many PhaseMasters to delete.
     */
    limit?: number
  }

  /**
   * PhaseMaster.results
   */
  export type PhaseMaster$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    where?: CalculationResultWhereInput
    orderBy?: CalculationResultOrderByWithRelationInput | CalculationResultOrderByWithRelationInput[]
    cursor?: CalculationResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CalculationResultScalarFieldEnum | CalculationResultScalarFieldEnum[]
  }

  /**
   * PhaseMaster without action
   */
  export type PhaseMasterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
  }


  /**
   * Model CalculationResult
   */

  export type AggregateCalculationResult = {
    _count: CalculationResultCountAggregateOutputType | null
    _avg: CalculationResultAvgAggregateOutputType | null
    _sum: CalculationResultSumAggregateOutputType | null
    _min: CalculationResultMinAggregateOutputType | null
    _max: CalculationResultMaxAggregateOutputType | null
  }

  export type CalculationResultAvgAggregateOutputType = {
    result_value: number | null
  }

  export type CalculationResultSumAggregateOutputType = {
    result_value: number | null
  }

  export type CalculationResultMinAggregateOutputType = {
    id: string | null
    run_id: string | null
    node_id: string | null
    cost_item_id: string | null
    phase_master_id: string | null
    result_value: number | null
    type: string | null
  }

  export type CalculationResultMaxAggregateOutputType = {
    id: string | null
    run_id: string | null
    node_id: string | null
    cost_item_id: string | null
    phase_master_id: string | null
    result_value: number | null
    type: string | null
  }

  export type CalculationResultCountAggregateOutputType = {
    id: number
    run_id: number
    node_id: number
    cost_item_id: number
    phase_master_id: number
    result_value: number
    type: number
    _all: number
  }


  export type CalculationResultAvgAggregateInputType = {
    result_value?: true
  }

  export type CalculationResultSumAggregateInputType = {
    result_value?: true
  }

  export type CalculationResultMinAggregateInputType = {
    id?: true
    run_id?: true
    node_id?: true
    cost_item_id?: true
    phase_master_id?: true
    result_value?: true
    type?: true
  }

  export type CalculationResultMaxAggregateInputType = {
    id?: true
    run_id?: true
    node_id?: true
    cost_item_id?: true
    phase_master_id?: true
    result_value?: true
    type?: true
  }

  export type CalculationResultCountAggregateInputType = {
    id?: true
    run_id?: true
    node_id?: true
    cost_item_id?: true
    phase_master_id?: true
    result_value?: true
    type?: true
    _all?: true
  }

  export type CalculationResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationResult to aggregate.
     */
    where?: CalculationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationResults to fetch.
     */
    orderBy?: CalculationResultOrderByWithRelationInput | CalculationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CalculationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CalculationResults
    **/
    _count?: true | CalculationResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CalculationResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CalculationResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CalculationResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CalculationResultMaxAggregateInputType
  }

  export type GetCalculationResultAggregateType<T extends CalculationResultAggregateArgs> = {
        [P in keyof T & keyof AggregateCalculationResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCalculationResult[P]>
      : GetScalarType<T[P], AggregateCalculationResult[P]>
  }




  export type CalculationResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationResultWhereInput
    orderBy?: CalculationResultOrderByWithAggregationInput | CalculationResultOrderByWithAggregationInput[]
    by: CalculationResultScalarFieldEnum[] | CalculationResultScalarFieldEnum
    having?: CalculationResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CalculationResultCountAggregateInputType | true
    _avg?: CalculationResultAvgAggregateInputType
    _sum?: CalculationResultSumAggregateInputType
    _min?: CalculationResultMinAggregateInputType
    _max?: CalculationResultMaxAggregateInputType
  }

  export type CalculationResultGroupByOutputType = {
    id: string
    run_id: string | null
    node_id: string
    cost_item_id: string
    phase_master_id: string | null
    result_value: number
    type: string
    _count: CalculationResultCountAggregateOutputType | null
    _avg: CalculationResultAvgAggregateOutputType | null
    _sum: CalculationResultSumAggregateOutputType | null
    _min: CalculationResultMinAggregateOutputType | null
    _max: CalculationResultMaxAggregateOutputType | null
  }

  type GetCalculationResultGroupByPayload<T extends CalculationResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CalculationResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CalculationResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CalculationResultGroupByOutputType[P]>
            : GetScalarType<T[P], CalculationResultGroupByOutputType[P]>
        }
      >
    >


  export type CalculationResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_master_id?: boolean
    result_value?: boolean
    type?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
    phase?: boolean | CalculationResult$phaseArgs<ExtArgs>
  }, ExtArgs["result"]["calculationResult"]>

  export type CalculationResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_master_id?: boolean
    result_value?: boolean
    type?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
    phase?: boolean | CalculationResult$phaseArgs<ExtArgs>
  }, ExtArgs["result"]["calculationResult"]>

  export type CalculationResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    run_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_master_id?: boolean
    result_value?: boolean
    type?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
    phase?: boolean | CalculationResult$phaseArgs<ExtArgs>
  }, ExtArgs["result"]["calculationResult"]>

  export type CalculationResultSelectScalar = {
    id?: boolean
    run_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_master_id?: boolean
    result_value?: boolean
    type?: boolean
  }

  export type CalculationResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "run_id" | "node_id" | "cost_item_id" | "phase_master_id" | "result_value" | "type", ExtArgs["result"]["calculationResult"]>
  export type CalculationResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
    phase?: boolean | CalculationResult$phaseArgs<ExtArgs>
  }
  export type CalculationResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
    phase?: boolean | CalculationResult$phaseArgs<ExtArgs>
  }
  export type CalculationResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
    node?: boolean | CalculationNodeDefaultArgs<ExtArgs>
    phase?: boolean | CalculationResult$phaseArgs<ExtArgs>
  }

  export type $CalculationResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CalculationResult"
    objects: {
      cost_item: Prisma.$CostItemPayload<ExtArgs>
      node: Prisma.$CalculationNodePayload<ExtArgs>
      phase: Prisma.$PhaseMasterPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      run_id: string | null
      node_id: string
      cost_item_id: string
      phase_master_id: string | null
      result_value: number
      type: string
    }, ExtArgs["result"]["calculationResult"]>
    composites: {}
  }

  type CalculationResultGetPayload<S extends boolean | null | undefined | CalculationResultDefaultArgs> = $Result.GetResult<Prisma.$CalculationResultPayload, S>

  type CalculationResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CalculationResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CalculationResultCountAggregateInputType | true
    }

  export interface CalculationResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CalculationResult'], meta: { name: 'CalculationResult' } }
    /**
     * Find zero or one CalculationResult that matches the filter.
     * @param {CalculationResultFindUniqueArgs} args - Arguments to find a CalculationResult
     * @example
     * // Get one CalculationResult
     * const calculationResult = await prisma.calculationResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CalculationResultFindUniqueArgs>(args: SelectSubset<T, CalculationResultFindUniqueArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CalculationResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CalculationResultFindUniqueOrThrowArgs} args - Arguments to find a CalculationResult
     * @example
     * // Get one CalculationResult
     * const calculationResult = await prisma.calculationResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CalculationResultFindUniqueOrThrowArgs>(args: SelectSubset<T, CalculationResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationResultFindFirstArgs} args - Arguments to find a CalculationResult
     * @example
     * // Get one CalculationResult
     * const calculationResult = await prisma.calculationResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CalculationResultFindFirstArgs>(args?: SelectSubset<T, CalculationResultFindFirstArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationResultFindFirstOrThrowArgs} args - Arguments to find a CalculationResult
     * @example
     * // Get one CalculationResult
     * const calculationResult = await prisma.calculationResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CalculationResultFindFirstOrThrowArgs>(args?: SelectSubset<T, CalculationResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CalculationResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CalculationResults
     * const calculationResults = await prisma.calculationResult.findMany()
     * 
     * // Get first 10 CalculationResults
     * const calculationResults = await prisma.calculationResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const calculationResultWithIdOnly = await prisma.calculationResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CalculationResultFindManyArgs>(args?: SelectSubset<T, CalculationResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CalculationResult.
     * @param {CalculationResultCreateArgs} args - Arguments to create a CalculationResult.
     * @example
     * // Create one CalculationResult
     * const CalculationResult = await prisma.calculationResult.create({
     *   data: {
     *     // ... data to create a CalculationResult
     *   }
     * })
     * 
     */
    create<T extends CalculationResultCreateArgs>(args: SelectSubset<T, CalculationResultCreateArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CalculationResults.
     * @param {CalculationResultCreateManyArgs} args - Arguments to create many CalculationResults.
     * @example
     * // Create many CalculationResults
     * const calculationResult = await prisma.calculationResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CalculationResultCreateManyArgs>(args?: SelectSubset<T, CalculationResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CalculationResults and returns the data saved in the database.
     * @param {CalculationResultCreateManyAndReturnArgs} args - Arguments to create many CalculationResults.
     * @example
     * // Create many CalculationResults
     * const calculationResult = await prisma.calculationResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CalculationResults and only return the `id`
     * const calculationResultWithIdOnly = await prisma.calculationResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CalculationResultCreateManyAndReturnArgs>(args?: SelectSubset<T, CalculationResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CalculationResult.
     * @param {CalculationResultDeleteArgs} args - Arguments to delete one CalculationResult.
     * @example
     * // Delete one CalculationResult
     * const CalculationResult = await prisma.calculationResult.delete({
     *   where: {
     *     // ... filter to delete one CalculationResult
     *   }
     * })
     * 
     */
    delete<T extends CalculationResultDeleteArgs>(args: SelectSubset<T, CalculationResultDeleteArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CalculationResult.
     * @param {CalculationResultUpdateArgs} args - Arguments to update one CalculationResult.
     * @example
     * // Update one CalculationResult
     * const calculationResult = await prisma.calculationResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CalculationResultUpdateArgs>(args: SelectSubset<T, CalculationResultUpdateArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CalculationResults.
     * @param {CalculationResultDeleteManyArgs} args - Arguments to filter CalculationResults to delete.
     * @example
     * // Delete a few CalculationResults
     * const { count } = await prisma.calculationResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CalculationResultDeleteManyArgs>(args?: SelectSubset<T, CalculationResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CalculationResults
     * const calculationResult = await prisma.calculationResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CalculationResultUpdateManyArgs>(args: SelectSubset<T, CalculationResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationResults and returns the data updated in the database.
     * @param {CalculationResultUpdateManyAndReturnArgs} args - Arguments to update many CalculationResults.
     * @example
     * // Update many CalculationResults
     * const calculationResult = await prisma.calculationResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CalculationResults and only return the `id`
     * const calculationResultWithIdOnly = await prisma.calculationResult.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CalculationResultUpdateManyAndReturnArgs>(args: SelectSubset<T, CalculationResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CalculationResult.
     * @param {CalculationResultUpsertArgs} args - Arguments to update or create a CalculationResult.
     * @example
     * // Update or create a CalculationResult
     * const calculationResult = await prisma.calculationResult.upsert({
     *   create: {
     *     // ... data to create a CalculationResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CalculationResult we want to update
     *   }
     * })
     */
    upsert<T extends CalculationResultUpsertArgs>(args: SelectSubset<T, CalculationResultUpsertArgs<ExtArgs>>): Prisma__CalculationResultClient<$Result.GetResult<Prisma.$CalculationResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CalculationResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationResultCountArgs} args - Arguments to filter CalculationResults to count.
     * @example
     * // Count the number of CalculationResults
     * const count = await prisma.calculationResult.count({
     *   where: {
     *     // ... the filter for the CalculationResults we want to count
     *   }
     * })
    **/
    count<T extends CalculationResultCountArgs>(
      args?: Subset<T, CalculationResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CalculationResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CalculationResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CalculationResultAggregateArgs>(args: Subset<T, CalculationResultAggregateArgs>): Prisma.PrismaPromise<GetCalculationResultAggregateType<T>>

    /**
     * Group by CalculationResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CalculationResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CalculationResultGroupByArgs['orderBy'] }
        : { orderBy?: CalculationResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CalculationResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCalculationResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CalculationResult model
   */
  readonly fields: CalculationResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CalculationResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CalculationResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cost_item<T extends CostItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CostItemDefaultArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    node<T extends CalculationNodeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CalculationNodeDefaultArgs<ExtArgs>>): Prisma__CalculationNodeClient<$Result.GetResult<Prisma.$CalculationNodePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    phase<T extends CalculationResult$phaseArgs<ExtArgs> = {}>(args?: Subset<T, CalculationResult$phaseArgs<ExtArgs>>): Prisma__PhaseMasterClient<$Result.GetResult<Prisma.$PhaseMasterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CalculationResult model
   */
  interface CalculationResultFieldRefs {
    readonly id: FieldRef<"CalculationResult", 'String'>
    readonly run_id: FieldRef<"CalculationResult", 'String'>
    readonly node_id: FieldRef<"CalculationResult", 'String'>
    readonly cost_item_id: FieldRef<"CalculationResult", 'String'>
    readonly phase_master_id: FieldRef<"CalculationResult", 'String'>
    readonly result_value: FieldRef<"CalculationResult", 'Float'>
    readonly type: FieldRef<"CalculationResult", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CalculationResult findUnique
   */
  export type CalculationResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * Filter, which CalculationResult to fetch.
     */
    where: CalculationResultWhereUniqueInput
  }

  /**
   * CalculationResult findUniqueOrThrow
   */
  export type CalculationResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * Filter, which CalculationResult to fetch.
     */
    where: CalculationResultWhereUniqueInput
  }

  /**
   * CalculationResult findFirst
   */
  export type CalculationResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * Filter, which CalculationResult to fetch.
     */
    where?: CalculationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationResults to fetch.
     */
    orderBy?: CalculationResultOrderByWithRelationInput | CalculationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationResults.
     */
    cursor?: CalculationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationResults.
     */
    distinct?: CalculationResultScalarFieldEnum | CalculationResultScalarFieldEnum[]
  }

  /**
   * CalculationResult findFirstOrThrow
   */
  export type CalculationResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * Filter, which CalculationResult to fetch.
     */
    where?: CalculationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationResults to fetch.
     */
    orderBy?: CalculationResultOrderByWithRelationInput | CalculationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationResults.
     */
    cursor?: CalculationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationResults.
     */
    distinct?: CalculationResultScalarFieldEnum | CalculationResultScalarFieldEnum[]
  }

  /**
   * CalculationResult findMany
   */
  export type CalculationResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * Filter, which CalculationResults to fetch.
     */
    where?: CalculationResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationResults to fetch.
     */
    orderBy?: CalculationResultOrderByWithRelationInput | CalculationResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CalculationResults.
     */
    cursor?: CalculationResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationResults.
     */
    distinct?: CalculationResultScalarFieldEnum | CalculationResultScalarFieldEnum[]
  }

  /**
   * CalculationResult create
   */
  export type CalculationResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * The data needed to create a CalculationResult.
     */
    data: XOR<CalculationResultCreateInput, CalculationResultUncheckedCreateInput>
  }

  /**
   * CalculationResult createMany
   */
  export type CalculationResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CalculationResults.
     */
    data: CalculationResultCreateManyInput | CalculationResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CalculationResult createManyAndReturn
   */
  export type CalculationResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * The data used to create many CalculationResults.
     */
    data: CalculationResultCreateManyInput | CalculationResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationResult update
   */
  export type CalculationResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * The data needed to update a CalculationResult.
     */
    data: XOR<CalculationResultUpdateInput, CalculationResultUncheckedUpdateInput>
    /**
     * Choose, which CalculationResult to update.
     */
    where: CalculationResultWhereUniqueInput
  }

  /**
   * CalculationResult updateMany
   */
  export type CalculationResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CalculationResults.
     */
    data: XOR<CalculationResultUpdateManyMutationInput, CalculationResultUncheckedUpdateManyInput>
    /**
     * Filter which CalculationResults to update
     */
    where?: CalculationResultWhereInput
    /**
     * Limit how many CalculationResults to update.
     */
    limit?: number
  }

  /**
   * CalculationResult updateManyAndReturn
   */
  export type CalculationResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * The data used to update CalculationResults.
     */
    data: XOR<CalculationResultUpdateManyMutationInput, CalculationResultUncheckedUpdateManyInput>
    /**
     * Filter which CalculationResults to update
     */
    where?: CalculationResultWhereInput
    /**
     * Limit how many CalculationResults to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationResult upsert
   */
  export type CalculationResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * The filter to search for the CalculationResult to update in case it exists.
     */
    where: CalculationResultWhereUniqueInput
    /**
     * In case the CalculationResult found by the `where` argument doesn't exist, create a new CalculationResult with this data.
     */
    create: XOR<CalculationResultCreateInput, CalculationResultUncheckedCreateInput>
    /**
     * In case the CalculationResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CalculationResultUpdateInput, CalculationResultUncheckedUpdateInput>
  }

  /**
   * CalculationResult delete
   */
  export type CalculationResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
    /**
     * Filter which CalculationResult to delete.
     */
    where: CalculationResultWhereUniqueInput
  }

  /**
   * CalculationResult deleteMany
   */
  export type CalculationResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationResults to delete
     */
    where?: CalculationResultWhereInput
    /**
     * Limit how many CalculationResults to delete.
     */
    limit?: number
  }

  /**
   * CalculationResult.phase
   */
  export type CalculationResult$phaseArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhaseMaster
     */
    select?: PhaseMasterSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PhaseMaster
     */
    omit?: PhaseMasterOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PhaseMasterInclude<ExtArgs> | null
    where?: PhaseMasterWhereInput
  }

  /**
   * CalculationResult without action
   */
  export type CalculationResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationResult
     */
    select?: CalculationResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationResult
     */
    omit?: CalculationResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationResultInclude<ExtArgs> | null
  }


  /**
   * Model CalculationDependency
   */

  export type AggregateCalculationDependency = {
    _count: CalculationDependencyCountAggregateOutputType | null
    _min: CalculationDependencyMinAggregateOutputType | null
    _max: CalculationDependencyMaxAggregateOutputType | null
  }

  export type CalculationDependencyMinAggregateOutputType = {
    id: string | null
    node_id: string | null
    depends_on_node_id: string | null
    cost_item_id: string | null
    phase_id: string | null
  }

  export type CalculationDependencyMaxAggregateOutputType = {
    id: string | null
    node_id: string | null
    depends_on_node_id: string | null
    cost_item_id: string | null
    phase_id: string | null
  }

  export type CalculationDependencyCountAggregateOutputType = {
    id: number
    node_id: number
    depends_on_node_id: number
    cost_item_id: number
    phase_id: number
    _all: number
  }


  export type CalculationDependencyMinAggregateInputType = {
    id?: true
    node_id?: true
    depends_on_node_id?: true
    cost_item_id?: true
    phase_id?: true
  }

  export type CalculationDependencyMaxAggregateInputType = {
    id?: true
    node_id?: true
    depends_on_node_id?: true
    cost_item_id?: true
    phase_id?: true
  }

  export type CalculationDependencyCountAggregateInputType = {
    id?: true
    node_id?: true
    depends_on_node_id?: true
    cost_item_id?: true
    phase_id?: true
    _all?: true
  }

  export type CalculationDependencyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationDependency to aggregate.
     */
    where?: CalculationDependencyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationDependencies to fetch.
     */
    orderBy?: CalculationDependencyOrderByWithRelationInput | CalculationDependencyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CalculationDependencyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationDependencies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationDependencies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CalculationDependencies
    **/
    _count?: true | CalculationDependencyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CalculationDependencyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CalculationDependencyMaxAggregateInputType
  }

  export type GetCalculationDependencyAggregateType<T extends CalculationDependencyAggregateArgs> = {
        [P in keyof T & keyof AggregateCalculationDependency]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCalculationDependency[P]>
      : GetScalarType<T[P], AggregateCalculationDependency[P]>
  }




  export type CalculationDependencyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationDependencyWhereInput
    orderBy?: CalculationDependencyOrderByWithAggregationInput | CalculationDependencyOrderByWithAggregationInput[]
    by: CalculationDependencyScalarFieldEnum[] | CalculationDependencyScalarFieldEnum
    having?: CalculationDependencyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CalculationDependencyCountAggregateInputType | true
    _min?: CalculationDependencyMinAggregateInputType
    _max?: CalculationDependencyMaxAggregateInputType
  }

  export type CalculationDependencyGroupByOutputType = {
    id: string
    node_id: string
    depends_on_node_id: string
    cost_item_id: string
    phase_id: string | null
    _count: CalculationDependencyCountAggregateOutputType | null
    _min: CalculationDependencyMinAggregateOutputType | null
    _max: CalculationDependencyMaxAggregateOutputType | null
  }

  type GetCalculationDependencyGroupByPayload<T extends CalculationDependencyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CalculationDependencyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CalculationDependencyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CalculationDependencyGroupByOutputType[P]>
            : GetScalarType<T[P], CalculationDependencyGroupByOutputType[P]>
        }
      >
    >


  export type CalculationDependencySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    node_id?: boolean
    depends_on_node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationDependency"]>

  export type CalculationDependencySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    node_id?: boolean
    depends_on_node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationDependency"]>

  export type CalculationDependencySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    node_id?: boolean
    depends_on_node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationDependency"]>

  export type CalculationDependencySelectScalar = {
    id?: boolean
    node_id?: boolean
    depends_on_node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
  }

  export type CalculationDependencyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "node_id" | "depends_on_node_id" | "cost_item_id" | "phase_id", ExtArgs["result"]["calculationDependency"]>
  export type CalculationDependencyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }
  export type CalculationDependencyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }
  export type CalculationDependencyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }

  export type $CalculationDependencyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CalculationDependency"
    objects: {
      cost_item: Prisma.$CostItemPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      node_id: string
      depends_on_node_id: string
      cost_item_id: string
      phase_id: string | null
    }, ExtArgs["result"]["calculationDependency"]>
    composites: {}
  }

  type CalculationDependencyGetPayload<S extends boolean | null | undefined | CalculationDependencyDefaultArgs> = $Result.GetResult<Prisma.$CalculationDependencyPayload, S>

  type CalculationDependencyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CalculationDependencyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CalculationDependencyCountAggregateInputType | true
    }

  export interface CalculationDependencyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CalculationDependency'], meta: { name: 'CalculationDependency' } }
    /**
     * Find zero or one CalculationDependency that matches the filter.
     * @param {CalculationDependencyFindUniqueArgs} args - Arguments to find a CalculationDependency
     * @example
     * // Get one CalculationDependency
     * const calculationDependency = await prisma.calculationDependency.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CalculationDependencyFindUniqueArgs>(args: SelectSubset<T, CalculationDependencyFindUniqueArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CalculationDependency that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CalculationDependencyFindUniqueOrThrowArgs} args - Arguments to find a CalculationDependency
     * @example
     * // Get one CalculationDependency
     * const calculationDependency = await prisma.calculationDependency.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CalculationDependencyFindUniqueOrThrowArgs>(args: SelectSubset<T, CalculationDependencyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationDependency that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationDependencyFindFirstArgs} args - Arguments to find a CalculationDependency
     * @example
     * // Get one CalculationDependency
     * const calculationDependency = await prisma.calculationDependency.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CalculationDependencyFindFirstArgs>(args?: SelectSubset<T, CalculationDependencyFindFirstArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationDependency that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationDependencyFindFirstOrThrowArgs} args - Arguments to find a CalculationDependency
     * @example
     * // Get one CalculationDependency
     * const calculationDependency = await prisma.calculationDependency.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CalculationDependencyFindFirstOrThrowArgs>(args?: SelectSubset<T, CalculationDependencyFindFirstOrThrowArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CalculationDependencies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationDependencyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CalculationDependencies
     * const calculationDependencies = await prisma.calculationDependency.findMany()
     * 
     * // Get first 10 CalculationDependencies
     * const calculationDependencies = await prisma.calculationDependency.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const calculationDependencyWithIdOnly = await prisma.calculationDependency.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CalculationDependencyFindManyArgs>(args?: SelectSubset<T, CalculationDependencyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CalculationDependency.
     * @param {CalculationDependencyCreateArgs} args - Arguments to create a CalculationDependency.
     * @example
     * // Create one CalculationDependency
     * const CalculationDependency = await prisma.calculationDependency.create({
     *   data: {
     *     // ... data to create a CalculationDependency
     *   }
     * })
     * 
     */
    create<T extends CalculationDependencyCreateArgs>(args: SelectSubset<T, CalculationDependencyCreateArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CalculationDependencies.
     * @param {CalculationDependencyCreateManyArgs} args - Arguments to create many CalculationDependencies.
     * @example
     * // Create many CalculationDependencies
     * const calculationDependency = await prisma.calculationDependency.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CalculationDependencyCreateManyArgs>(args?: SelectSubset<T, CalculationDependencyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CalculationDependencies and returns the data saved in the database.
     * @param {CalculationDependencyCreateManyAndReturnArgs} args - Arguments to create many CalculationDependencies.
     * @example
     * // Create many CalculationDependencies
     * const calculationDependency = await prisma.calculationDependency.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CalculationDependencies and only return the `id`
     * const calculationDependencyWithIdOnly = await prisma.calculationDependency.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CalculationDependencyCreateManyAndReturnArgs>(args?: SelectSubset<T, CalculationDependencyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CalculationDependency.
     * @param {CalculationDependencyDeleteArgs} args - Arguments to delete one CalculationDependency.
     * @example
     * // Delete one CalculationDependency
     * const CalculationDependency = await prisma.calculationDependency.delete({
     *   where: {
     *     // ... filter to delete one CalculationDependency
     *   }
     * })
     * 
     */
    delete<T extends CalculationDependencyDeleteArgs>(args: SelectSubset<T, CalculationDependencyDeleteArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CalculationDependency.
     * @param {CalculationDependencyUpdateArgs} args - Arguments to update one CalculationDependency.
     * @example
     * // Update one CalculationDependency
     * const calculationDependency = await prisma.calculationDependency.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CalculationDependencyUpdateArgs>(args: SelectSubset<T, CalculationDependencyUpdateArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CalculationDependencies.
     * @param {CalculationDependencyDeleteManyArgs} args - Arguments to filter CalculationDependencies to delete.
     * @example
     * // Delete a few CalculationDependencies
     * const { count } = await prisma.calculationDependency.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CalculationDependencyDeleteManyArgs>(args?: SelectSubset<T, CalculationDependencyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationDependencies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationDependencyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CalculationDependencies
     * const calculationDependency = await prisma.calculationDependency.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CalculationDependencyUpdateManyArgs>(args: SelectSubset<T, CalculationDependencyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationDependencies and returns the data updated in the database.
     * @param {CalculationDependencyUpdateManyAndReturnArgs} args - Arguments to update many CalculationDependencies.
     * @example
     * // Update many CalculationDependencies
     * const calculationDependency = await prisma.calculationDependency.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CalculationDependencies and only return the `id`
     * const calculationDependencyWithIdOnly = await prisma.calculationDependency.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CalculationDependencyUpdateManyAndReturnArgs>(args: SelectSubset<T, CalculationDependencyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CalculationDependency.
     * @param {CalculationDependencyUpsertArgs} args - Arguments to update or create a CalculationDependency.
     * @example
     * // Update or create a CalculationDependency
     * const calculationDependency = await prisma.calculationDependency.upsert({
     *   create: {
     *     // ... data to create a CalculationDependency
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CalculationDependency we want to update
     *   }
     * })
     */
    upsert<T extends CalculationDependencyUpsertArgs>(args: SelectSubset<T, CalculationDependencyUpsertArgs<ExtArgs>>): Prisma__CalculationDependencyClient<$Result.GetResult<Prisma.$CalculationDependencyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CalculationDependencies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationDependencyCountArgs} args - Arguments to filter CalculationDependencies to count.
     * @example
     * // Count the number of CalculationDependencies
     * const count = await prisma.calculationDependency.count({
     *   where: {
     *     // ... the filter for the CalculationDependencies we want to count
     *   }
     * })
    **/
    count<T extends CalculationDependencyCountArgs>(
      args?: Subset<T, CalculationDependencyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CalculationDependencyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CalculationDependency.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationDependencyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CalculationDependencyAggregateArgs>(args: Subset<T, CalculationDependencyAggregateArgs>): Prisma.PrismaPromise<GetCalculationDependencyAggregateType<T>>

    /**
     * Group by CalculationDependency.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationDependencyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CalculationDependencyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CalculationDependencyGroupByArgs['orderBy'] }
        : { orderBy?: CalculationDependencyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CalculationDependencyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCalculationDependencyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CalculationDependency model
   */
  readonly fields: CalculationDependencyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CalculationDependency.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CalculationDependencyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cost_item<T extends CostItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CostItemDefaultArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CalculationDependency model
   */
  interface CalculationDependencyFieldRefs {
    readonly id: FieldRef<"CalculationDependency", 'String'>
    readonly node_id: FieldRef<"CalculationDependency", 'String'>
    readonly depends_on_node_id: FieldRef<"CalculationDependency", 'String'>
    readonly cost_item_id: FieldRef<"CalculationDependency", 'String'>
    readonly phase_id: FieldRef<"CalculationDependency", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CalculationDependency findUnique
   */
  export type CalculationDependencyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * Filter, which CalculationDependency to fetch.
     */
    where: CalculationDependencyWhereUniqueInput
  }

  /**
   * CalculationDependency findUniqueOrThrow
   */
  export type CalculationDependencyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * Filter, which CalculationDependency to fetch.
     */
    where: CalculationDependencyWhereUniqueInput
  }

  /**
   * CalculationDependency findFirst
   */
  export type CalculationDependencyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * Filter, which CalculationDependency to fetch.
     */
    where?: CalculationDependencyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationDependencies to fetch.
     */
    orderBy?: CalculationDependencyOrderByWithRelationInput | CalculationDependencyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationDependencies.
     */
    cursor?: CalculationDependencyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationDependencies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationDependencies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationDependencies.
     */
    distinct?: CalculationDependencyScalarFieldEnum | CalculationDependencyScalarFieldEnum[]
  }

  /**
   * CalculationDependency findFirstOrThrow
   */
  export type CalculationDependencyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * Filter, which CalculationDependency to fetch.
     */
    where?: CalculationDependencyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationDependencies to fetch.
     */
    orderBy?: CalculationDependencyOrderByWithRelationInput | CalculationDependencyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationDependencies.
     */
    cursor?: CalculationDependencyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationDependencies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationDependencies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationDependencies.
     */
    distinct?: CalculationDependencyScalarFieldEnum | CalculationDependencyScalarFieldEnum[]
  }

  /**
   * CalculationDependency findMany
   */
  export type CalculationDependencyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * Filter, which CalculationDependencies to fetch.
     */
    where?: CalculationDependencyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationDependencies to fetch.
     */
    orderBy?: CalculationDependencyOrderByWithRelationInput | CalculationDependencyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CalculationDependencies.
     */
    cursor?: CalculationDependencyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationDependencies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationDependencies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationDependencies.
     */
    distinct?: CalculationDependencyScalarFieldEnum | CalculationDependencyScalarFieldEnum[]
  }

  /**
   * CalculationDependency create
   */
  export type CalculationDependencyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * The data needed to create a CalculationDependency.
     */
    data: XOR<CalculationDependencyCreateInput, CalculationDependencyUncheckedCreateInput>
  }

  /**
   * CalculationDependency createMany
   */
  export type CalculationDependencyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CalculationDependencies.
     */
    data: CalculationDependencyCreateManyInput | CalculationDependencyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CalculationDependency createManyAndReturn
   */
  export type CalculationDependencyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * The data used to create many CalculationDependencies.
     */
    data: CalculationDependencyCreateManyInput | CalculationDependencyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationDependency update
   */
  export type CalculationDependencyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * The data needed to update a CalculationDependency.
     */
    data: XOR<CalculationDependencyUpdateInput, CalculationDependencyUncheckedUpdateInput>
    /**
     * Choose, which CalculationDependency to update.
     */
    where: CalculationDependencyWhereUniqueInput
  }

  /**
   * CalculationDependency updateMany
   */
  export type CalculationDependencyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CalculationDependencies.
     */
    data: XOR<CalculationDependencyUpdateManyMutationInput, CalculationDependencyUncheckedUpdateManyInput>
    /**
     * Filter which CalculationDependencies to update
     */
    where?: CalculationDependencyWhereInput
    /**
     * Limit how many CalculationDependencies to update.
     */
    limit?: number
  }

  /**
   * CalculationDependency updateManyAndReturn
   */
  export type CalculationDependencyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * The data used to update CalculationDependencies.
     */
    data: XOR<CalculationDependencyUpdateManyMutationInput, CalculationDependencyUncheckedUpdateManyInput>
    /**
     * Filter which CalculationDependencies to update
     */
    where?: CalculationDependencyWhereInput
    /**
     * Limit how many CalculationDependencies to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationDependency upsert
   */
  export type CalculationDependencyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * The filter to search for the CalculationDependency to update in case it exists.
     */
    where: CalculationDependencyWhereUniqueInput
    /**
     * In case the CalculationDependency found by the `where` argument doesn't exist, create a new CalculationDependency with this data.
     */
    create: XOR<CalculationDependencyCreateInput, CalculationDependencyUncheckedCreateInput>
    /**
     * In case the CalculationDependency was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CalculationDependencyUpdateInput, CalculationDependencyUncheckedUpdateInput>
  }

  /**
   * CalculationDependency delete
   */
  export type CalculationDependencyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
    /**
     * Filter which CalculationDependency to delete.
     */
    where: CalculationDependencyWhereUniqueInput
  }

  /**
   * CalculationDependency deleteMany
   */
  export type CalculationDependencyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationDependencies to delete
     */
    where?: CalculationDependencyWhereInput
    /**
     * Limit how many CalculationDependencies to delete.
     */
    limit?: number
  }

  /**
   * CalculationDependency without action
   */
  export type CalculationDependencyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationDependency
     */
    select?: CalculationDependencySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationDependency
     */
    omit?: CalculationDependencyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationDependencyInclude<ExtArgs> | null
  }


  /**
   * Model CalculationFormula
   */

  export type AggregateCalculationFormula = {
    _count: CalculationFormulaCountAggregateOutputType | null
    _min: CalculationFormulaMinAggregateOutputType | null
    _max: CalculationFormulaMaxAggregateOutputType | null
  }

  export type CalculationFormulaMinAggregateOutputType = {
    formula_id: string | null
    node_id: string | null
    cost_item_id: string | null
    phase_id: string | null
    dsl_expression: string | null
    version: string | null
    effective_from: Date | null
    effective_to: Date | null
  }

  export type CalculationFormulaMaxAggregateOutputType = {
    formula_id: string | null
    node_id: string | null
    cost_item_id: string | null
    phase_id: string | null
    dsl_expression: string | null
    version: string | null
    effective_from: Date | null
    effective_to: Date | null
  }

  export type CalculationFormulaCountAggregateOutputType = {
    formula_id: number
    node_id: number
    cost_item_id: number
    phase_id: number
    dsl_expression: number
    version: number
    effective_from: number
    effective_to: number
    _all: number
  }


  export type CalculationFormulaMinAggregateInputType = {
    formula_id?: true
    node_id?: true
    cost_item_id?: true
    phase_id?: true
    dsl_expression?: true
    version?: true
    effective_from?: true
    effective_to?: true
  }

  export type CalculationFormulaMaxAggregateInputType = {
    formula_id?: true
    node_id?: true
    cost_item_id?: true
    phase_id?: true
    dsl_expression?: true
    version?: true
    effective_from?: true
    effective_to?: true
  }

  export type CalculationFormulaCountAggregateInputType = {
    formula_id?: true
    node_id?: true
    cost_item_id?: true
    phase_id?: true
    dsl_expression?: true
    version?: true
    effective_from?: true
    effective_to?: true
    _all?: true
  }

  export type CalculationFormulaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationFormula to aggregate.
     */
    where?: CalculationFormulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationFormulas to fetch.
     */
    orderBy?: CalculationFormulaOrderByWithRelationInput | CalculationFormulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CalculationFormulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationFormulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationFormulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CalculationFormulas
    **/
    _count?: true | CalculationFormulaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CalculationFormulaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CalculationFormulaMaxAggregateInputType
  }

  export type GetCalculationFormulaAggregateType<T extends CalculationFormulaAggregateArgs> = {
        [P in keyof T & keyof AggregateCalculationFormula]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCalculationFormula[P]>
      : GetScalarType<T[P], AggregateCalculationFormula[P]>
  }




  export type CalculationFormulaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CalculationFormulaWhereInput
    orderBy?: CalculationFormulaOrderByWithAggregationInput | CalculationFormulaOrderByWithAggregationInput[]
    by: CalculationFormulaScalarFieldEnum[] | CalculationFormulaScalarFieldEnum
    having?: CalculationFormulaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CalculationFormulaCountAggregateInputType | true
    _min?: CalculationFormulaMinAggregateInputType
    _max?: CalculationFormulaMaxAggregateInputType
  }

  export type CalculationFormulaGroupByOutputType = {
    formula_id: string
    node_id: string
    cost_item_id: string
    phase_id: string | null
    dsl_expression: string
    version: string | null
    effective_from: Date | null
    effective_to: Date | null
    _count: CalculationFormulaCountAggregateOutputType | null
    _min: CalculationFormulaMinAggregateOutputType | null
    _max: CalculationFormulaMaxAggregateOutputType | null
  }

  type GetCalculationFormulaGroupByPayload<T extends CalculationFormulaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CalculationFormulaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CalculationFormulaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CalculationFormulaGroupByOutputType[P]>
            : GetScalarType<T[P], CalculationFormulaGroupByOutputType[P]>
        }
      >
    >


  export type CalculationFormulaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    formula_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
    dsl_expression?: boolean
    version?: boolean
    effective_from?: boolean
    effective_to?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationFormula"]>

  export type CalculationFormulaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    formula_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
    dsl_expression?: boolean
    version?: boolean
    effective_from?: boolean
    effective_to?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationFormula"]>

  export type CalculationFormulaSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    formula_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
    dsl_expression?: boolean
    version?: boolean
    effective_from?: boolean
    effective_to?: boolean
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["calculationFormula"]>

  export type CalculationFormulaSelectScalar = {
    formula_id?: boolean
    node_id?: boolean
    cost_item_id?: boolean
    phase_id?: boolean
    dsl_expression?: boolean
    version?: boolean
    effective_from?: boolean
    effective_to?: boolean
  }

  export type CalculationFormulaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"formula_id" | "node_id" | "cost_item_id" | "phase_id" | "dsl_expression" | "version" | "effective_from" | "effective_to", ExtArgs["result"]["calculationFormula"]>
  export type CalculationFormulaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }
  export type CalculationFormulaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }
  export type CalculationFormulaIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cost_item?: boolean | CostItemDefaultArgs<ExtArgs>
  }

  export type $CalculationFormulaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CalculationFormula"
    objects: {
      cost_item: Prisma.$CostItemPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      formula_id: string
      node_id: string
      cost_item_id: string
      phase_id: string | null
      dsl_expression: string
      version: string | null
      effective_from: Date | null
      effective_to: Date | null
    }, ExtArgs["result"]["calculationFormula"]>
    composites: {}
  }

  type CalculationFormulaGetPayload<S extends boolean | null | undefined | CalculationFormulaDefaultArgs> = $Result.GetResult<Prisma.$CalculationFormulaPayload, S>

  type CalculationFormulaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CalculationFormulaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CalculationFormulaCountAggregateInputType | true
    }

  export interface CalculationFormulaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CalculationFormula'], meta: { name: 'CalculationFormula' } }
    /**
     * Find zero or one CalculationFormula that matches the filter.
     * @param {CalculationFormulaFindUniqueArgs} args - Arguments to find a CalculationFormula
     * @example
     * // Get one CalculationFormula
     * const calculationFormula = await prisma.calculationFormula.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CalculationFormulaFindUniqueArgs>(args: SelectSubset<T, CalculationFormulaFindUniqueArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CalculationFormula that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CalculationFormulaFindUniqueOrThrowArgs} args - Arguments to find a CalculationFormula
     * @example
     * // Get one CalculationFormula
     * const calculationFormula = await prisma.calculationFormula.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CalculationFormulaFindUniqueOrThrowArgs>(args: SelectSubset<T, CalculationFormulaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationFormula that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationFormulaFindFirstArgs} args - Arguments to find a CalculationFormula
     * @example
     * // Get one CalculationFormula
     * const calculationFormula = await prisma.calculationFormula.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CalculationFormulaFindFirstArgs>(args?: SelectSubset<T, CalculationFormulaFindFirstArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CalculationFormula that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationFormulaFindFirstOrThrowArgs} args - Arguments to find a CalculationFormula
     * @example
     * // Get one CalculationFormula
     * const calculationFormula = await prisma.calculationFormula.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CalculationFormulaFindFirstOrThrowArgs>(args?: SelectSubset<T, CalculationFormulaFindFirstOrThrowArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CalculationFormulas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationFormulaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CalculationFormulas
     * const calculationFormulas = await prisma.calculationFormula.findMany()
     * 
     * // Get first 10 CalculationFormulas
     * const calculationFormulas = await prisma.calculationFormula.findMany({ take: 10 })
     * 
     * // Only select the `formula_id`
     * const calculationFormulaWithFormula_idOnly = await prisma.calculationFormula.findMany({ select: { formula_id: true } })
     * 
     */
    findMany<T extends CalculationFormulaFindManyArgs>(args?: SelectSubset<T, CalculationFormulaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CalculationFormula.
     * @param {CalculationFormulaCreateArgs} args - Arguments to create a CalculationFormula.
     * @example
     * // Create one CalculationFormula
     * const CalculationFormula = await prisma.calculationFormula.create({
     *   data: {
     *     // ... data to create a CalculationFormula
     *   }
     * })
     * 
     */
    create<T extends CalculationFormulaCreateArgs>(args: SelectSubset<T, CalculationFormulaCreateArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CalculationFormulas.
     * @param {CalculationFormulaCreateManyArgs} args - Arguments to create many CalculationFormulas.
     * @example
     * // Create many CalculationFormulas
     * const calculationFormula = await prisma.calculationFormula.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CalculationFormulaCreateManyArgs>(args?: SelectSubset<T, CalculationFormulaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CalculationFormulas and returns the data saved in the database.
     * @param {CalculationFormulaCreateManyAndReturnArgs} args - Arguments to create many CalculationFormulas.
     * @example
     * // Create many CalculationFormulas
     * const calculationFormula = await prisma.calculationFormula.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CalculationFormulas and only return the `formula_id`
     * const calculationFormulaWithFormula_idOnly = await prisma.calculationFormula.createManyAndReturn({
     *   select: { formula_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CalculationFormulaCreateManyAndReturnArgs>(args?: SelectSubset<T, CalculationFormulaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CalculationFormula.
     * @param {CalculationFormulaDeleteArgs} args - Arguments to delete one CalculationFormula.
     * @example
     * // Delete one CalculationFormula
     * const CalculationFormula = await prisma.calculationFormula.delete({
     *   where: {
     *     // ... filter to delete one CalculationFormula
     *   }
     * })
     * 
     */
    delete<T extends CalculationFormulaDeleteArgs>(args: SelectSubset<T, CalculationFormulaDeleteArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CalculationFormula.
     * @param {CalculationFormulaUpdateArgs} args - Arguments to update one CalculationFormula.
     * @example
     * // Update one CalculationFormula
     * const calculationFormula = await prisma.calculationFormula.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CalculationFormulaUpdateArgs>(args: SelectSubset<T, CalculationFormulaUpdateArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CalculationFormulas.
     * @param {CalculationFormulaDeleteManyArgs} args - Arguments to filter CalculationFormulas to delete.
     * @example
     * // Delete a few CalculationFormulas
     * const { count } = await prisma.calculationFormula.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CalculationFormulaDeleteManyArgs>(args?: SelectSubset<T, CalculationFormulaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationFormulas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationFormulaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CalculationFormulas
     * const calculationFormula = await prisma.calculationFormula.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CalculationFormulaUpdateManyArgs>(args: SelectSubset<T, CalculationFormulaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CalculationFormulas and returns the data updated in the database.
     * @param {CalculationFormulaUpdateManyAndReturnArgs} args - Arguments to update many CalculationFormulas.
     * @example
     * // Update many CalculationFormulas
     * const calculationFormula = await prisma.calculationFormula.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CalculationFormulas and only return the `formula_id`
     * const calculationFormulaWithFormula_idOnly = await prisma.calculationFormula.updateManyAndReturn({
     *   select: { formula_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CalculationFormulaUpdateManyAndReturnArgs>(args: SelectSubset<T, CalculationFormulaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CalculationFormula.
     * @param {CalculationFormulaUpsertArgs} args - Arguments to update or create a CalculationFormula.
     * @example
     * // Update or create a CalculationFormula
     * const calculationFormula = await prisma.calculationFormula.upsert({
     *   create: {
     *     // ... data to create a CalculationFormula
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CalculationFormula we want to update
     *   }
     * })
     */
    upsert<T extends CalculationFormulaUpsertArgs>(args: SelectSubset<T, CalculationFormulaUpsertArgs<ExtArgs>>): Prisma__CalculationFormulaClient<$Result.GetResult<Prisma.$CalculationFormulaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CalculationFormulas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationFormulaCountArgs} args - Arguments to filter CalculationFormulas to count.
     * @example
     * // Count the number of CalculationFormulas
     * const count = await prisma.calculationFormula.count({
     *   where: {
     *     // ... the filter for the CalculationFormulas we want to count
     *   }
     * })
    **/
    count<T extends CalculationFormulaCountArgs>(
      args?: Subset<T, CalculationFormulaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CalculationFormulaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CalculationFormula.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationFormulaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CalculationFormulaAggregateArgs>(args: Subset<T, CalculationFormulaAggregateArgs>): Prisma.PrismaPromise<GetCalculationFormulaAggregateType<T>>

    /**
     * Group by CalculationFormula.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CalculationFormulaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CalculationFormulaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CalculationFormulaGroupByArgs['orderBy'] }
        : { orderBy?: CalculationFormulaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CalculationFormulaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCalculationFormulaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CalculationFormula model
   */
  readonly fields: CalculationFormulaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CalculationFormula.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CalculationFormulaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cost_item<T extends CostItemDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CostItemDefaultArgs<ExtArgs>>): Prisma__CostItemClient<$Result.GetResult<Prisma.$CostItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CalculationFormula model
   */
  interface CalculationFormulaFieldRefs {
    readonly formula_id: FieldRef<"CalculationFormula", 'String'>
    readonly node_id: FieldRef<"CalculationFormula", 'String'>
    readonly cost_item_id: FieldRef<"CalculationFormula", 'String'>
    readonly phase_id: FieldRef<"CalculationFormula", 'String'>
    readonly dsl_expression: FieldRef<"CalculationFormula", 'String'>
    readonly version: FieldRef<"CalculationFormula", 'String'>
    readonly effective_from: FieldRef<"CalculationFormula", 'DateTime'>
    readonly effective_to: FieldRef<"CalculationFormula", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CalculationFormula findUnique
   */
  export type CalculationFormulaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * Filter, which CalculationFormula to fetch.
     */
    where: CalculationFormulaWhereUniqueInput
  }

  /**
   * CalculationFormula findUniqueOrThrow
   */
  export type CalculationFormulaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * Filter, which CalculationFormula to fetch.
     */
    where: CalculationFormulaWhereUniqueInput
  }

  /**
   * CalculationFormula findFirst
   */
  export type CalculationFormulaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * Filter, which CalculationFormula to fetch.
     */
    where?: CalculationFormulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationFormulas to fetch.
     */
    orderBy?: CalculationFormulaOrderByWithRelationInput | CalculationFormulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationFormulas.
     */
    cursor?: CalculationFormulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationFormulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationFormulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationFormulas.
     */
    distinct?: CalculationFormulaScalarFieldEnum | CalculationFormulaScalarFieldEnum[]
  }

  /**
   * CalculationFormula findFirstOrThrow
   */
  export type CalculationFormulaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * Filter, which CalculationFormula to fetch.
     */
    where?: CalculationFormulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationFormulas to fetch.
     */
    orderBy?: CalculationFormulaOrderByWithRelationInput | CalculationFormulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CalculationFormulas.
     */
    cursor?: CalculationFormulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationFormulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationFormulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationFormulas.
     */
    distinct?: CalculationFormulaScalarFieldEnum | CalculationFormulaScalarFieldEnum[]
  }

  /**
   * CalculationFormula findMany
   */
  export type CalculationFormulaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * Filter, which CalculationFormulas to fetch.
     */
    where?: CalculationFormulaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CalculationFormulas to fetch.
     */
    orderBy?: CalculationFormulaOrderByWithRelationInput | CalculationFormulaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CalculationFormulas.
     */
    cursor?: CalculationFormulaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CalculationFormulas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CalculationFormulas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CalculationFormulas.
     */
    distinct?: CalculationFormulaScalarFieldEnum | CalculationFormulaScalarFieldEnum[]
  }

  /**
   * CalculationFormula create
   */
  export type CalculationFormulaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * The data needed to create a CalculationFormula.
     */
    data: XOR<CalculationFormulaCreateInput, CalculationFormulaUncheckedCreateInput>
  }

  /**
   * CalculationFormula createMany
   */
  export type CalculationFormulaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CalculationFormulas.
     */
    data: CalculationFormulaCreateManyInput | CalculationFormulaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CalculationFormula createManyAndReturn
   */
  export type CalculationFormulaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * The data used to create many CalculationFormulas.
     */
    data: CalculationFormulaCreateManyInput | CalculationFormulaCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationFormula update
   */
  export type CalculationFormulaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * The data needed to update a CalculationFormula.
     */
    data: XOR<CalculationFormulaUpdateInput, CalculationFormulaUncheckedUpdateInput>
    /**
     * Choose, which CalculationFormula to update.
     */
    where: CalculationFormulaWhereUniqueInput
  }

  /**
   * CalculationFormula updateMany
   */
  export type CalculationFormulaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CalculationFormulas.
     */
    data: XOR<CalculationFormulaUpdateManyMutationInput, CalculationFormulaUncheckedUpdateManyInput>
    /**
     * Filter which CalculationFormulas to update
     */
    where?: CalculationFormulaWhereInput
    /**
     * Limit how many CalculationFormulas to update.
     */
    limit?: number
  }

  /**
   * CalculationFormula updateManyAndReturn
   */
  export type CalculationFormulaUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * The data used to update CalculationFormulas.
     */
    data: XOR<CalculationFormulaUpdateManyMutationInput, CalculationFormulaUncheckedUpdateManyInput>
    /**
     * Filter which CalculationFormulas to update
     */
    where?: CalculationFormulaWhereInput
    /**
     * Limit how many CalculationFormulas to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CalculationFormula upsert
   */
  export type CalculationFormulaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * The filter to search for the CalculationFormula to update in case it exists.
     */
    where: CalculationFormulaWhereUniqueInput
    /**
     * In case the CalculationFormula found by the `where` argument doesn't exist, create a new CalculationFormula with this data.
     */
    create: XOR<CalculationFormulaCreateInput, CalculationFormulaUncheckedCreateInput>
    /**
     * In case the CalculationFormula was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CalculationFormulaUpdateInput, CalculationFormulaUncheckedUpdateInput>
  }

  /**
   * CalculationFormula delete
   */
  export type CalculationFormulaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
    /**
     * Filter which CalculationFormula to delete.
     */
    where: CalculationFormulaWhereUniqueInput
  }

  /**
   * CalculationFormula deleteMany
   */
  export type CalculationFormulaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CalculationFormulas to delete
     */
    where?: CalculationFormulaWhereInput
    /**
     * Limit how many CalculationFormulas to delete.
     */
    limit?: number
  }

  /**
   * CalculationFormula without action
   */
  export type CalculationFormulaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CalculationFormula
     */
    select?: CalculationFormulaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CalculationFormula
     */
    omit?: CalculationFormulaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CalculationFormulaInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const MineScalarFieldEnum: {
    mine_id: 'mine_id',
    name: 'name',
    type: 'type',
    location: 'location',
    created_at: 'created_at'
  };

  export type MineScalarFieldEnum = (typeof MineScalarFieldEnum)[keyof typeof MineScalarFieldEnum]


  export const MineOperationalYearScalarFieldEnum: {
    id: 'id',
    mine_id: 'mine_id',
    year: 'year',
    is_active: 'is_active'
  };

  export type MineOperationalYearScalarFieldEnum = (typeof MineOperationalYearScalarFieldEnum)[keyof typeof MineOperationalYearScalarFieldEnum]


  export const EntityMasterScalarFieldEnum: {
    entity_master_id: 'entity_master_id',
    name: 'name'
  };

  export type EntityMasterScalarFieldEnum = (typeof EntityMasterScalarFieldEnum)[keyof typeof EntityMasterScalarFieldEnum]


  export const FunctionMasterScalarFieldEnum: {
    function_master_id: 'function_master_id',
    entity_master_id: 'entity_master_id',
    function_name: 'function_name'
  };

  export type FunctionMasterScalarFieldEnum = (typeof FunctionMasterScalarFieldEnum)[keyof typeof FunctionMasterScalarFieldEnum]


  export const CostItemScalarFieldEnum: {
    cost_item_id: 'cost_item_id',
    function_master_id: 'function_master_id',
    mine_id: 'mine_id',
    name: 'name',
    category: 'category',
    created_at: 'created_at'
  };

  export type CostItemScalarFieldEnum = (typeof CostItemScalarFieldEnum)[keyof typeof CostItemScalarFieldEnum]


  export const CalculationNodeScalarFieldEnum: {
    node_id: 'node_id',
    name: 'name',
    node_type: 'node_type'
  };

  export type CalculationNodeScalarFieldEnum = (typeof CalculationNodeScalarFieldEnum)[keyof typeof CalculationNodeScalarFieldEnum]


  export const CalculationInputScalarFieldEnum: {
    id: 'id',
    cost_item_id: 'cost_item_id',
    node_id: 'node_id',
    run_id: 'run_id',
    input_value: 'input_value'
  };

  export type CalculationInputScalarFieldEnum = (typeof CalculationInputScalarFieldEnum)[keyof typeof CalculationInputScalarFieldEnum]


  export const PhaseMasterScalarFieldEnum: {
    phase_master_id: 'phase_master_id',
    name: 'name'
  };

  export type PhaseMasterScalarFieldEnum = (typeof PhaseMasterScalarFieldEnum)[keyof typeof PhaseMasterScalarFieldEnum]


  export const CalculationResultScalarFieldEnum: {
    id: 'id',
    run_id: 'run_id',
    node_id: 'node_id',
    cost_item_id: 'cost_item_id',
    phase_master_id: 'phase_master_id',
    result_value: 'result_value',
    type: 'type'
  };

  export type CalculationResultScalarFieldEnum = (typeof CalculationResultScalarFieldEnum)[keyof typeof CalculationResultScalarFieldEnum]


  export const CalculationDependencyScalarFieldEnum: {
    id: 'id',
    node_id: 'node_id',
    depends_on_node_id: 'depends_on_node_id',
    cost_item_id: 'cost_item_id',
    phase_id: 'phase_id'
  };

  export type CalculationDependencyScalarFieldEnum = (typeof CalculationDependencyScalarFieldEnum)[keyof typeof CalculationDependencyScalarFieldEnum]


  export const CalculationFormulaScalarFieldEnum: {
    formula_id: 'formula_id',
    node_id: 'node_id',
    cost_item_id: 'cost_item_id',
    phase_id: 'phase_id',
    dsl_expression: 'dsl_expression',
    version: 'version',
    effective_from: 'effective_from',
    effective_to: 'effective_to'
  };

  export type CalculationFormulaScalarFieldEnum = (typeof CalculationFormulaScalarFieldEnum)[keyof typeof CalculationFormulaScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type MineWhereInput = {
    AND?: MineWhereInput | MineWhereInput[]
    OR?: MineWhereInput[]
    NOT?: MineWhereInput | MineWhereInput[]
    mine_id?: StringFilter<"Mine"> | string
    name?: StringFilter<"Mine"> | string
    type?: StringNullableFilter<"Mine"> | string | null
    location?: StringNullableFilter<"Mine"> | string | null
    created_at?: DateTimeFilter<"Mine"> | Date | string
    operational_years?: MineOperationalYearListRelationFilter
    cost_items?: CostItemListRelationFilter
  }

  export type MineOrderByWithRelationInput = {
    mine_id?: SortOrder
    name?: SortOrder
    type?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    created_at?: SortOrder
    operational_years?: MineOperationalYearOrderByRelationAggregateInput
    cost_items?: CostItemOrderByRelationAggregateInput
  }

  export type MineWhereUniqueInput = Prisma.AtLeast<{
    mine_id?: string
    AND?: MineWhereInput | MineWhereInput[]
    OR?: MineWhereInput[]
    NOT?: MineWhereInput | MineWhereInput[]
    name?: StringFilter<"Mine"> | string
    type?: StringNullableFilter<"Mine"> | string | null
    location?: StringNullableFilter<"Mine"> | string | null
    created_at?: DateTimeFilter<"Mine"> | Date | string
    operational_years?: MineOperationalYearListRelationFilter
    cost_items?: CostItemListRelationFilter
  }, "mine_id">

  export type MineOrderByWithAggregationInput = {
    mine_id?: SortOrder
    name?: SortOrder
    type?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: MineCountOrderByAggregateInput
    _max?: MineMaxOrderByAggregateInput
    _min?: MineMinOrderByAggregateInput
  }

  export type MineScalarWhereWithAggregatesInput = {
    AND?: MineScalarWhereWithAggregatesInput | MineScalarWhereWithAggregatesInput[]
    OR?: MineScalarWhereWithAggregatesInput[]
    NOT?: MineScalarWhereWithAggregatesInput | MineScalarWhereWithAggregatesInput[]
    mine_id?: StringWithAggregatesFilter<"Mine"> | string
    name?: StringWithAggregatesFilter<"Mine"> | string
    type?: StringNullableWithAggregatesFilter<"Mine"> | string | null
    location?: StringNullableWithAggregatesFilter<"Mine"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"Mine"> | Date | string
  }

  export type MineOperationalYearWhereInput = {
    AND?: MineOperationalYearWhereInput | MineOperationalYearWhereInput[]
    OR?: MineOperationalYearWhereInput[]
    NOT?: MineOperationalYearWhereInput | MineOperationalYearWhereInput[]
    id?: StringFilter<"MineOperationalYear"> | string
    mine_id?: StringFilter<"MineOperationalYear"> | string
    year?: IntFilter<"MineOperationalYear"> | number
    is_active?: StringFilter<"MineOperationalYear"> | string
    mine?: XOR<MineScalarRelationFilter, MineWhereInput>
  }

  export type MineOperationalYearOrderByWithRelationInput = {
    id?: SortOrder
    mine_id?: SortOrder
    year?: SortOrder
    is_active?: SortOrder
    mine?: MineOrderByWithRelationInput
  }

  export type MineOperationalYearWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MineOperationalYearWhereInput | MineOperationalYearWhereInput[]
    OR?: MineOperationalYearWhereInput[]
    NOT?: MineOperationalYearWhereInput | MineOperationalYearWhereInput[]
    mine_id?: StringFilter<"MineOperationalYear"> | string
    year?: IntFilter<"MineOperationalYear"> | number
    is_active?: StringFilter<"MineOperationalYear"> | string
    mine?: XOR<MineScalarRelationFilter, MineWhereInput>
  }, "id">

  export type MineOperationalYearOrderByWithAggregationInput = {
    id?: SortOrder
    mine_id?: SortOrder
    year?: SortOrder
    is_active?: SortOrder
    _count?: MineOperationalYearCountOrderByAggregateInput
    _avg?: MineOperationalYearAvgOrderByAggregateInput
    _max?: MineOperationalYearMaxOrderByAggregateInput
    _min?: MineOperationalYearMinOrderByAggregateInput
    _sum?: MineOperationalYearSumOrderByAggregateInput
  }

  export type MineOperationalYearScalarWhereWithAggregatesInput = {
    AND?: MineOperationalYearScalarWhereWithAggregatesInput | MineOperationalYearScalarWhereWithAggregatesInput[]
    OR?: MineOperationalYearScalarWhereWithAggregatesInput[]
    NOT?: MineOperationalYearScalarWhereWithAggregatesInput | MineOperationalYearScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MineOperationalYear"> | string
    mine_id?: StringWithAggregatesFilter<"MineOperationalYear"> | string
    year?: IntWithAggregatesFilter<"MineOperationalYear"> | number
    is_active?: StringWithAggregatesFilter<"MineOperationalYear"> | string
  }

  export type EntityMasterWhereInput = {
    AND?: EntityMasterWhereInput | EntityMasterWhereInput[]
    OR?: EntityMasterWhereInput[]
    NOT?: EntityMasterWhereInput | EntityMasterWhereInput[]
    entity_master_id?: StringFilter<"EntityMaster"> | string
    name?: StringFilter<"EntityMaster"> | string
    functions?: FunctionMasterListRelationFilter
  }

  export type EntityMasterOrderByWithRelationInput = {
    entity_master_id?: SortOrder
    name?: SortOrder
    functions?: FunctionMasterOrderByRelationAggregateInput
  }

  export type EntityMasterWhereUniqueInput = Prisma.AtLeast<{
    entity_master_id?: string
    AND?: EntityMasterWhereInput | EntityMasterWhereInput[]
    OR?: EntityMasterWhereInput[]
    NOT?: EntityMasterWhereInput | EntityMasterWhereInput[]
    name?: StringFilter<"EntityMaster"> | string
    functions?: FunctionMasterListRelationFilter
  }, "entity_master_id">

  export type EntityMasterOrderByWithAggregationInput = {
    entity_master_id?: SortOrder
    name?: SortOrder
    _count?: EntityMasterCountOrderByAggregateInput
    _max?: EntityMasterMaxOrderByAggregateInput
    _min?: EntityMasterMinOrderByAggregateInput
  }

  export type EntityMasterScalarWhereWithAggregatesInput = {
    AND?: EntityMasterScalarWhereWithAggregatesInput | EntityMasterScalarWhereWithAggregatesInput[]
    OR?: EntityMasterScalarWhereWithAggregatesInput[]
    NOT?: EntityMasterScalarWhereWithAggregatesInput | EntityMasterScalarWhereWithAggregatesInput[]
    entity_master_id?: StringWithAggregatesFilter<"EntityMaster"> | string
    name?: StringWithAggregatesFilter<"EntityMaster"> | string
  }

  export type FunctionMasterWhereInput = {
    AND?: FunctionMasterWhereInput | FunctionMasterWhereInput[]
    OR?: FunctionMasterWhereInput[]
    NOT?: FunctionMasterWhereInput | FunctionMasterWhereInput[]
    function_master_id?: StringFilter<"FunctionMaster"> | string
    entity_master_id?: StringFilter<"FunctionMaster"> | string
    function_name?: StringFilter<"FunctionMaster"> | string
    entity?: XOR<EntityMasterScalarRelationFilter, EntityMasterWhereInput>
    cost_items?: CostItemListRelationFilter
  }

  export type FunctionMasterOrderByWithRelationInput = {
    function_master_id?: SortOrder
    entity_master_id?: SortOrder
    function_name?: SortOrder
    entity?: EntityMasterOrderByWithRelationInput
    cost_items?: CostItemOrderByRelationAggregateInput
  }

  export type FunctionMasterWhereUniqueInput = Prisma.AtLeast<{
    function_master_id?: string
    AND?: FunctionMasterWhereInput | FunctionMasterWhereInput[]
    OR?: FunctionMasterWhereInput[]
    NOT?: FunctionMasterWhereInput | FunctionMasterWhereInput[]
    entity_master_id?: StringFilter<"FunctionMaster"> | string
    function_name?: StringFilter<"FunctionMaster"> | string
    entity?: XOR<EntityMasterScalarRelationFilter, EntityMasterWhereInput>
    cost_items?: CostItemListRelationFilter
  }, "function_master_id">

  export type FunctionMasterOrderByWithAggregationInput = {
    function_master_id?: SortOrder
    entity_master_id?: SortOrder
    function_name?: SortOrder
    _count?: FunctionMasterCountOrderByAggregateInput
    _max?: FunctionMasterMaxOrderByAggregateInput
    _min?: FunctionMasterMinOrderByAggregateInput
  }

  export type FunctionMasterScalarWhereWithAggregatesInput = {
    AND?: FunctionMasterScalarWhereWithAggregatesInput | FunctionMasterScalarWhereWithAggregatesInput[]
    OR?: FunctionMasterScalarWhereWithAggregatesInput[]
    NOT?: FunctionMasterScalarWhereWithAggregatesInput | FunctionMasterScalarWhereWithAggregatesInput[]
    function_master_id?: StringWithAggregatesFilter<"FunctionMaster"> | string
    entity_master_id?: StringWithAggregatesFilter<"FunctionMaster"> | string
    function_name?: StringWithAggregatesFilter<"FunctionMaster"> | string
  }

  export type CostItemWhereInput = {
    AND?: CostItemWhereInput | CostItemWhereInput[]
    OR?: CostItemWhereInput[]
    NOT?: CostItemWhereInput | CostItemWhereInput[]
    cost_item_id?: StringFilter<"CostItem"> | string
    function_master_id?: StringFilter<"CostItem"> | string
    mine_id?: StringFilter<"CostItem"> | string
    name?: StringFilter<"CostItem"> | string
    category?: StringNullableFilter<"CostItem"> | string | null
    created_at?: DateTimeFilter<"CostItem"> | Date | string
    function?: XOR<FunctionMasterScalarRelationFilter, FunctionMasterWhereInput>
    mine?: XOR<MineScalarRelationFilter, MineWhereInput>
    inputs?: CalculationInputListRelationFilter
    results?: CalculationResultListRelationFilter
    dependencies?: CalculationDependencyListRelationFilter
    formulas?: CalculationFormulaListRelationFilter
  }

  export type CostItemOrderByWithRelationInput = {
    cost_item_id?: SortOrder
    function_master_id?: SortOrder
    mine_id?: SortOrder
    name?: SortOrder
    category?: SortOrderInput | SortOrder
    created_at?: SortOrder
    function?: FunctionMasterOrderByWithRelationInput
    mine?: MineOrderByWithRelationInput
    inputs?: CalculationInputOrderByRelationAggregateInput
    results?: CalculationResultOrderByRelationAggregateInput
    dependencies?: CalculationDependencyOrderByRelationAggregateInput
    formulas?: CalculationFormulaOrderByRelationAggregateInput
  }

  export type CostItemWhereUniqueInput = Prisma.AtLeast<{
    cost_item_id?: string
    AND?: CostItemWhereInput | CostItemWhereInput[]
    OR?: CostItemWhereInput[]
    NOT?: CostItemWhereInput | CostItemWhereInput[]
    function_master_id?: StringFilter<"CostItem"> | string
    mine_id?: StringFilter<"CostItem"> | string
    name?: StringFilter<"CostItem"> | string
    category?: StringNullableFilter<"CostItem"> | string | null
    created_at?: DateTimeFilter<"CostItem"> | Date | string
    function?: XOR<FunctionMasterScalarRelationFilter, FunctionMasterWhereInput>
    mine?: XOR<MineScalarRelationFilter, MineWhereInput>
    inputs?: CalculationInputListRelationFilter
    results?: CalculationResultListRelationFilter
    dependencies?: CalculationDependencyListRelationFilter
    formulas?: CalculationFormulaListRelationFilter
  }, "cost_item_id">

  export type CostItemOrderByWithAggregationInput = {
    cost_item_id?: SortOrder
    function_master_id?: SortOrder
    mine_id?: SortOrder
    name?: SortOrder
    category?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: CostItemCountOrderByAggregateInput
    _max?: CostItemMaxOrderByAggregateInput
    _min?: CostItemMinOrderByAggregateInput
  }

  export type CostItemScalarWhereWithAggregatesInput = {
    AND?: CostItemScalarWhereWithAggregatesInput | CostItemScalarWhereWithAggregatesInput[]
    OR?: CostItemScalarWhereWithAggregatesInput[]
    NOT?: CostItemScalarWhereWithAggregatesInput | CostItemScalarWhereWithAggregatesInput[]
    cost_item_id?: StringWithAggregatesFilter<"CostItem"> | string
    function_master_id?: StringWithAggregatesFilter<"CostItem"> | string
    mine_id?: StringWithAggregatesFilter<"CostItem"> | string
    name?: StringWithAggregatesFilter<"CostItem"> | string
    category?: StringNullableWithAggregatesFilter<"CostItem"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"CostItem"> | Date | string
  }

  export type CalculationNodeWhereInput = {
    AND?: CalculationNodeWhereInput | CalculationNodeWhereInput[]
    OR?: CalculationNodeWhereInput[]
    NOT?: CalculationNodeWhereInput | CalculationNodeWhereInput[]
    node_id?: StringFilter<"CalculationNode"> | string
    name?: StringFilter<"CalculationNode"> | string
    node_type?: StringFilter<"CalculationNode"> | string
    inputs?: CalculationInputListRelationFilter
    results?: CalculationResultListRelationFilter
  }

  export type CalculationNodeOrderByWithRelationInput = {
    node_id?: SortOrder
    name?: SortOrder
    node_type?: SortOrder
    inputs?: CalculationInputOrderByRelationAggregateInput
    results?: CalculationResultOrderByRelationAggregateInput
  }

  export type CalculationNodeWhereUniqueInput = Prisma.AtLeast<{
    node_id?: string
    AND?: CalculationNodeWhereInput | CalculationNodeWhereInput[]
    OR?: CalculationNodeWhereInput[]
    NOT?: CalculationNodeWhereInput | CalculationNodeWhereInput[]
    name?: StringFilter<"CalculationNode"> | string
    node_type?: StringFilter<"CalculationNode"> | string
    inputs?: CalculationInputListRelationFilter
    results?: CalculationResultListRelationFilter
  }, "node_id">

  export type CalculationNodeOrderByWithAggregationInput = {
    node_id?: SortOrder
    name?: SortOrder
    node_type?: SortOrder
    _count?: CalculationNodeCountOrderByAggregateInput
    _max?: CalculationNodeMaxOrderByAggregateInput
    _min?: CalculationNodeMinOrderByAggregateInput
  }

  export type CalculationNodeScalarWhereWithAggregatesInput = {
    AND?: CalculationNodeScalarWhereWithAggregatesInput | CalculationNodeScalarWhereWithAggregatesInput[]
    OR?: CalculationNodeScalarWhereWithAggregatesInput[]
    NOT?: CalculationNodeScalarWhereWithAggregatesInput | CalculationNodeScalarWhereWithAggregatesInput[]
    node_id?: StringWithAggregatesFilter<"CalculationNode"> | string
    name?: StringWithAggregatesFilter<"CalculationNode"> | string
    node_type?: StringWithAggregatesFilter<"CalculationNode"> | string
  }

  export type CalculationInputWhereInput = {
    AND?: CalculationInputWhereInput | CalculationInputWhereInput[]
    OR?: CalculationInputWhereInput[]
    NOT?: CalculationInputWhereInput | CalculationInputWhereInput[]
    id?: StringFilter<"CalculationInput"> | string
    cost_item_id?: StringFilter<"CalculationInput"> | string
    node_id?: StringFilter<"CalculationInput"> | string
    run_id?: StringNullableFilter<"CalculationInput"> | string | null
    input_value?: FloatFilter<"CalculationInput"> | number
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
    node?: XOR<CalculationNodeScalarRelationFilter, CalculationNodeWhereInput>
  }

  export type CalculationInputOrderByWithRelationInput = {
    id?: SortOrder
    cost_item_id?: SortOrder
    node_id?: SortOrder
    run_id?: SortOrderInput | SortOrder
    input_value?: SortOrder
    cost_item?: CostItemOrderByWithRelationInput
    node?: CalculationNodeOrderByWithRelationInput
  }

  export type CalculationInputWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CalculationInputWhereInput | CalculationInputWhereInput[]
    OR?: CalculationInputWhereInput[]
    NOT?: CalculationInputWhereInput | CalculationInputWhereInput[]
    cost_item_id?: StringFilter<"CalculationInput"> | string
    node_id?: StringFilter<"CalculationInput"> | string
    run_id?: StringNullableFilter<"CalculationInput"> | string | null
    input_value?: FloatFilter<"CalculationInput"> | number
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
    node?: XOR<CalculationNodeScalarRelationFilter, CalculationNodeWhereInput>
  }, "id">

  export type CalculationInputOrderByWithAggregationInput = {
    id?: SortOrder
    cost_item_id?: SortOrder
    node_id?: SortOrder
    run_id?: SortOrderInput | SortOrder
    input_value?: SortOrder
    _count?: CalculationInputCountOrderByAggregateInput
    _avg?: CalculationInputAvgOrderByAggregateInput
    _max?: CalculationInputMaxOrderByAggregateInput
    _min?: CalculationInputMinOrderByAggregateInput
    _sum?: CalculationInputSumOrderByAggregateInput
  }

  export type CalculationInputScalarWhereWithAggregatesInput = {
    AND?: CalculationInputScalarWhereWithAggregatesInput | CalculationInputScalarWhereWithAggregatesInput[]
    OR?: CalculationInputScalarWhereWithAggregatesInput[]
    NOT?: CalculationInputScalarWhereWithAggregatesInput | CalculationInputScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CalculationInput"> | string
    cost_item_id?: StringWithAggregatesFilter<"CalculationInput"> | string
    node_id?: StringWithAggregatesFilter<"CalculationInput"> | string
    run_id?: StringNullableWithAggregatesFilter<"CalculationInput"> | string | null
    input_value?: FloatWithAggregatesFilter<"CalculationInput"> | number
  }

  export type PhaseMasterWhereInput = {
    AND?: PhaseMasterWhereInput | PhaseMasterWhereInput[]
    OR?: PhaseMasterWhereInput[]
    NOT?: PhaseMasterWhereInput | PhaseMasterWhereInput[]
    phase_master_id?: StringFilter<"PhaseMaster"> | string
    name?: StringFilter<"PhaseMaster"> | string
    results?: CalculationResultListRelationFilter
  }

  export type PhaseMasterOrderByWithRelationInput = {
    phase_master_id?: SortOrder
    name?: SortOrder
    results?: CalculationResultOrderByRelationAggregateInput
  }

  export type PhaseMasterWhereUniqueInput = Prisma.AtLeast<{
    phase_master_id?: string
    AND?: PhaseMasterWhereInput | PhaseMasterWhereInput[]
    OR?: PhaseMasterWhereInput[]
    NOT?: PhaseMasterWhereInput | PhaseMasterWhereInput[]
    name?: StringFilter<"PhaseMaster"> | string
    results?: CalculationResultListRelationFilter
  }, "phase_master_id">

  export type PhaseMasterOrderByWithAggregationInput = {
    phase_master_id?: SortOrder
    name?: SortOrder
    _count?: PhaseMasterCountOrderByAggregateInput
    _max?: PhaseMasterMaxOrderByAggregateInput
    _min?: PhaseMasterMinOrderByAggregateInput
  }

  export type PhaseMasterScalarWhereWithAggregatesInput = {
    AND?: PhaseMasterScalarWhereWithAggregatesInput | PhaseMasterScalarWhereWithAggregatesInput[]
    OR?: PhaseMasterScalarWhereWithAggregatesInput[]
    NOT?: PhaseMasterScalarWhereWithAggregatesInput | PhaseMasterScalarWhereWithAggregatesInput[]
    phase_master_id?: StringWithAggregatesFilter<"PhaseMaster"> | string
    name?: StringWithAggregatesFilter<"PhaseMaster"> | string
  }

  export type CalculationResultWhereInput = {
    AND?: CalculationResultWhereInput | CalculationResultWhereInput[]
    OR?: CalculationResultWhereInput[]
    NOT?: CalculationResultWhereInput | CalculationResultWhereInput[]
    id?: StringFilter<"CalculationResult"> | string
    run_id?: StringNullableFilter<"CalculationResult"> | string | null
    node_id?: StringFilter<"CalculationResult"> | string
    cost_item_id?: StringFilter<"CalculationResult"> | string
    phase_master_id?: StringNullableFilter<"CalculationResult"> | string | null
    result_value?: FloatFilter<"CalculationResult"> | number
    type?: StringFilter<"CalculationResult"> | string
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
    node?: XOR<CalculationNodeScalarRelationFilter, CalculationNodeWhereInput>
    phase?: XOR<PhaseMasterNullableScalarRelationFilter, PhaseMasterWhereInput> | null
  }

  export type CalculationResultOrderByWithRelationInput = {
    id?: SortOrder
    run_id?: SortOrderInput | SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_master_id?: SortOrderInput | SortOrder
    result_value?: SortOrder
    type?: SortOrder
    cost_item?: CostItemOrderByWithRelationInput
    node?: CalculationNodeOrderByWithRelationInput
    phase?: PhaseMasterOrderByWithRelationInput
  }

  export type CalculationResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CalculationResultWhereInput | CalculationResultWhereInput[]
    OR?: CalculationResultWhereInput[]
    NOT?: CalculationResultWhereInput | CalculationResultWhereInput[]
    run_id?: StringNullableFilter<"CalculationResult"> | string | null
    node_id?: StringFilter<"CalculationResult"> | string
    cost_item_id?: StringFilter<"CalculationResult"> | string
    phase_master_id?: StringNullableFilter<"CalculationResult"> | string | null
    result_value?: FloatFilter<"CalculationResult"> | number
    type?: StringFilter<"CalculationResult"> | string
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
    node?: XOR<CalculationNodeScalarRelationFilter, CalculationNodeWhereInput>
    phase?: XOR<PhaseMasterNullableScalarRelationFilter, PhaseMasterWhereInput> | null
  }, "id">

  export type CalculationResultOrderByWithAggregationInput = {
    id?: SortOrder
    run_id?: SortOrderInput | SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_master_id?: SortOrderInput | SortOrder
    result_value?: SortOrder
    type?: SortOrder
    _count?: CalculationResultCountOrderByAggregateInput
    _avg?: CalculationResultAvgOrderByAggregateInput
    _max?: CalculationResultMaxOrderByAggregateInput
    _min?: CalculationResultMinOrderByAggregateInput
    _sum?: CalculationResultSumOrderByAggregateInput
  }

  export type CalculationResultScalarWhereWithAggregatesInput = {
    AND?: CalculationResultScalarWhereWithAggregatesInput | CalculationResultScalarWhereWithAggregatesInput[]
    OR?: CalculationResultScalarWhereWithAggregatesInput[]
    NOT?: CalculationResultScalarWhereWithAggregatesInput | CalculationResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CalculationResult"> | string
    run_id?: StringNullableWithAggregatesFilter<"CalculationResult"> | string | null
    node_id?: StringWithAggregatesFilter<"CalculationResult"> | string
    cost_item_id?: StringWithAggregatesFilter<"CalculationResult"> | string
    phase_master_id?: StringNullableWithAggregatesFilter<"CalculationResult"> | string | null
    result_value?: FloatWithAggregatesFilter<"CalculationResult"> | number
    type?: StringWithAggregatesFilter<"CalculationResult"> | string
  }

  export type CalculationDependencyWhereInput = {
    AND?: CalculationDependencyWhereInput | CalculationDependencyWhereInput[]
    OR?: CalculationDependencyWhereInput[]
    NOT?: CalculationDependencyWhereInput | CalculationDependencyWhereInput[]
    id?: StringFilter<"CalculationDependency"> | string
    node_id?: StringFilter<"CalculationDependency"> | string
    depends_on_node_id?: StringFilter<"CalculationDependency"> | string
    cost_item_id?: StringFilter<"CalculationDependency"> | string
    phase_id?: StringNullableFilter<"CalculationDependency"> | string | null
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
  }

  export type CalculationDependencyOrderByWithRelationInput = {
    id?: SortOrder
    node_id?: SortOrder
    depends_on_node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrderInput | SortOrder
    cost_item?: CostItemOrderByWithRelationInput
  }

  export type CalculationDependencyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CalculationDependencyWhereInput | CalculationDependencyWhereInput[]
    OR?: CalculationDependencyWhereInput[]
    NOT?: CalculationDependencyWhereInput | CalculationDependencyWhereInput[]
    node_id?: StringFilter<"CalculationDependency"> | string
    depends_on_node_id?: StringFilter<"CalculationDependency"> | string
    cost_item_id?: StringFilter<"CalculationDependency"> | string
    phase_id?: StringNullableFilter<"CalculationDependency"> | string | null
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
  }, "id">

  export type CalculationDependencyOrderByWithAggregationInput = {
    id?: SortOrder
    node_id?: SortOrder
    depends_on_node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrderInput | SortOrder
    _count?: CalculationDependencyCountOrderByAggregateInput
    _max?: CalculationDependencyMaxOrderByAggregateInput
    _min?: CalculationDependencyMinOrderByAggregateInput
  }

  export type CalculationDependencyScalarWhereWithAggregatesInput = {
    AND?: CalculationDependencyScalarWhereWithAggregatesInput | CalculationDependencyScalarWhereWithAggregatesInput[]
    OR?: CalculationDependencyScalarWhereWithAggregatesInput[]
    NOT?: CalculationDependencyScalarWhereWithAggregatesInput | CalculationDependencyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CalculationDependency"> | string
    node_id?: StringWithAggregatesFilter<"CalculationDependency"> | string
    depends_on_node_id?: StringWithAggregatesFilter<"CalculationDependency"> | string
    cost_item_id?: StringWithAggregatesFilter<"CalculationDependency"> | string
    phase_id?: StringNullableWithAggregatesFilter<"CalculationDependency"> | string | null
  }

  export type CalculationFormulaWhereInput = {
    AND?: CalculationFormulaWhereInput | CalculationFormulaWhereInput[]
    OR?: CalculationFormulaWhereInput[]
    NOT?: CalculationFormulaWhereInput | CalculationFormulaWhereInput[]
    formula_id?: StringFilter<"CalculationFormula"> | string
    node_id?: StringFilter<"CalculationFormula"> | string
    cost_item_id?: StringFilter<"CalculationFormula"> | string
    phase_id?: StringNullableFilter<"CalculationFormula"> | string | null
    dsl_expression?: StringFilter<"CalculationFormula"> | string
    version?: StringNullableFilter<"CalculationFormula"> | string | null
    effective_from?: DateTimeNullableFilter<"CalculationFormula"> | Date | string | null
    effective_to?: DateTimeNullableFilter<"CalculationFormula"> | Date | string | null
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
  }

  export type CalculationFormulaOrderByWithRelationInput = {
    formula_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrderInput | SortOrder
    dsl_expression?: SortOrder
    version?: SortOrderInput | SortOrder
    effective_from?: SortOrderInput | SortOrder
    effective_to?: SortOrderInput | SortOrder
    cost_item?: CostItemOrderByWithRelationInput
  }

  export type CalculationFormulaWhereUniqueInput = Prisma.AtLeast<{
    formula_id?: string
    AND?: CalculationFormulaWhereInput | CalculationFormulaWhereInput[]
    OR?: CalculationFormulaWhereInput[]
    NOT?: CalculationFormulaWhereInput | CalculationFormulaWhereInput[]
    node_id?: StringFilter<"CalculationFormula"> | string
    cost_item_id?: StringFilter<"CalculationFormula"> | string
    phase_id?: StringNullableFilter<"CalculationFormula"> | string | null
    dsl_expression?: StringFilter<"CalculationFormula"> | string
    version?: StringNullableFilter<"CalculationFormula"> | string | null
    effective_from?: DateTimeNullableFilter<"CalculationFormula"> | Date | string | null
    effective_to?: DateTimeNullableFilter<"CalculationFormula"> | Date | string | null
    cost_item?: XOR<CostItemScalarRelationFilter, CostItemWhereInput>
  }, "formula_id">

  export type CalculationFormulaOrderByWithAggregationInput = {
    formula_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrderInput | SortOrder
    dsl_expression?: SortOrder
    version?: SortOrderInput | SortOrder
    effective_from?: SortOrderInput | SortOrder
    effective_to?: SortOrderInput | SortOrder
    _count?: CalculationFormulaCountOrderByAggregateInput
    _max?: CalculationFormulaMaxOrderByAggregateInput
    _min?: CalculationFormulaMinOrderByAggregateInput
  }

  export type CalculationFormulaScalarWhereWithAggregatesInput = {
    AND?: CalculationFormulaScalarWhereWithAggregatesInput | CalculationFormulaScalarWhereWithAggregatesInput[]
    OR?: CalculationFormulaScalarWhereWithAggregatesInput[]
    NOT?: CalculationFormulaScalarWhereWithAggregatesInput | CalculationFormulaScalarWhereWithAggregatesInput[]
    formula_id?: StringWithAggregatesFilter<"CalculationFormula"> | string
    node_id?: StringWithAggregatesFilter<"CalculationFormula"> | string
    cost_item_id?: StringWithAggregatesFilter<"CalculationFormula"> | string
    phase_id?: StringNullableWithAggregatesFilter<"CalculationFormula"> | string | null
    dsl_expression?: StringWithAggregatesFilter<"CalculationFormula"> | string
    version?: StringNullableWithAggregatesFilter<"CalculationFormula"> | string | null
    effective_from?: DateTimeNullableWithAggregatesFilter<"CalculationFormula"> | Date | string | null
    effective_to?: DateTimeNullableWithAggregatesFilter<"CalculationFormula"> | Date | string | null
  }

  export type MineCreateInput = {
    mine_id?: string
    name: string
    type?: string | null
    location?: string | null
    created_at?: Date | string
    operational_years?: MineOperationalYearCreateNestedManyWithoutMineInput
    cost_items?: CostItemCreateNestedManyWithoutMineInput
  }

  export type MineUncheckedCreateInput = {
    mine_id?: string
    name: string
    type?: string | null
    location?: string | null
    created_at?: Date | string
    operational_years?: MineOperationalYearUncheckedCreateNestedManyWithoutMineInput
    cost_items?: CostItemUncheckedCreateNestedManyWithoutMineInput
  }

  export type MineUpdateInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    operational_years?: MineOperationalYearUpdateManyWithoutMineNestedInput
    cost_items?: CostItemUpdateManyWithoutMineNestedInput
  }

  export type MineUncheckedUpdateInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    operational_years?: MineOperationalYearUncheckedUpdateManyWithoutMineNestedInput
    cost_items?: CostItemUncheckedUpdateManyWithoutMineNestedInput
  }

  export type MineCreateManyInput = {
    mine_id?: string
    name: string
    type?: string | null
    location?: string | null
    created_at?: Date | string
  }

  export type MineUpdateManyMutationInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MineUncheckedUpdateManyInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MineOperationalYearCreateInput = {
    id?: string
    year: number
    is_active?: string
    mine: MineCreateNestedOneWithoutOperational_yearsInput
  }

  export type MineOperationalYearUncheckedCreateInput = {
    id?: string
    mine_id: string
    year: number
    is_active?: string
  }

  export type MineOperationalYearUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    is_active?: StringFieldUpdateOperationsInput | string
    mine?: MineUpdateOneRequiredWithoutOperational_yearsNestedInput
  }

  export type MineOperationalYearUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    is_active?: StringFieldUpdateOperationsInput | string
  }

  export type MineOperationalYearCreateManyInput = {
    id?: string
    mine_id: string
    year: number
    is_active?: string
  }

  export type MineOperationalYearUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    is_active?: StringFieldUpdateOperationsInput | string
  }

  export type MineOperationalYearUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    is_active?: StringFieldUpdateOperationsInput | string
  }

  export type EntityMasterCreateInput = {
    entity_master_id?: string
    name: string
    functions?: FunctionMasterCreateNestedManyWithoutEntityInput
  }

  export type EntityMasterUncheckedCreateInput = {
    entity_master_id?: string
    name: string
    functions?: FunctionMasterUncheckedCreateNestedManyWithoutEntityInput
  }

  export type EntityMasterUpdateInput = {
    entity_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    functions?: FunctionMasterUpdateManyWithoutEntityNestedInput
  }

  export type EntityMasterUncheckedUpdateInput = {
    entity_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    functions?: FunctionMasterUncheckedUpdateManyWithoutEntityNestedInput
  }

  export type EntityMasterCreateManyInput = {
    entity_master_id?: string
    name: string
  }

  export type EntityMasterUpdateManyMutationInput = {
    entity_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type EntityMasterUncheckedUpdateManyInput = {
    entity_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type FunctionMasterCreateInput = {
    function_master_id?: string
    function_name: string
    entity: EntityMasterCreateNestedOneWithoutFunctionsInput
    cost_items?: CostItemCreateNestedManyWithoutFunctionInput
  }

  export type FunctionMasterUncheckedCreateInput = {
    function_master_id?: string
    entity_master_id: string
    function_name: string
    cost_items?: CostItemUncheckedCreateNestedManyWithoutFunctionInput
  }

  export type FunctionMasterUpdateInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
    entity?: EntityMasterUpdateOneRequiredWithoutFunctionsNestedInput
    cost_items?: CostItemUpdateManyWithoutFunctionNestedInput
  }

  export type FunctionMasterUncheckedUpdateInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    entity_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
    cost_items?: CostItemUncheckedUpdateManyWithoutFunctionNestedInput
  }

  export type FunctionMasterCreateManyInput = {
    function_master_id?: string
    entity_master_id: string
    function_name: string
  }

  export type FunctionMasterUpdateManyMutationInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
  }

  export type FunctionMasterUncheckedUpdateManyInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    entity_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
  }

  export type CostItemCreateInput = {
    cost_item_id?: string
    name: string
    category?: string | null
    created_at?: Date | string
    function: FunctionMasterCreateNestedOneWithoutCost_itemsInput
    mine: MineCreateNestedOneWithoutCost_itemsInput
    inputs?: CalculationInputCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUncheckedCreateInput = {
    cost_item_id?: string
    function_master_id: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultUncheckedCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyUncheckedCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaUncheckedCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUpdateInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    function?: FunctionMasterUpdateOneRequiredWithoutCost_itemsNestedInput
    mine?: MineUpdateOneRequiredWithoutCost_itemsNestedInput
    inputs?: CalculationInputUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUncheckedUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUncheckedUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUncheckedUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemCreateManyInput = {
    cost_item_id?: string
    function_master_id: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
  }

  export type CostItemUpdateManyMutationInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CostItemUncheckedUpdateManyInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CalculationNodeCreateInput = {
    node_id?: string
    name: string
    node_type: string
    inputs?: CalculationInputCreateNestedManyWithoutNodeInput
    results?: CalculationResultCreateNestedManyWithoutNodeInput
  }

  export type CalculationNodeUncheckedCreateInput = {
    node_id?: string
    name: string
    node_type: string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutNodeInput
    results?: CalculationResultUncheckedCreateNestedManyWithoutNodeInput
  }

  export type CalculationNodeUpdateInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
    inputs?: CalculationInputUpdateManyWithoutNodeNestedInput
    results?: CalculationResultUpdateManyWithoutNodeNestedInput
  }

  export type CalculationNodeUncheckedUpdateInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutNodeNestedInput
    results?: CalculationResultUncheckedUpdateManyWithoutNodeNestedInput
  }

  export type CalculationNodeCreateManyInput = {
    node_id?: string
    name: string
    node_type: string
  }

  export type CalculationNodeUpdateManyMutationInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationNodeUncheckedUpdateManyInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationInputCreateInput = {
    id?: string
    run_id?: string | null
    input_value: number
    cost_item: CostItemCreateNestedOneWithoutInputsInput
    node: CalculationNodeCreateNestedOneWithoutInputsInput
  }

  export type CalculationInputUncheckedCreateInput = {
    id?: string
    cost_item_id: string
    node_id: string
    run_id?: string | null
    input_value: number
  }

  export type CalculationInputUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
    cost_item?: CostItemUpdateOneRequiredWithoutInputsNestedInput
    node?: CalculationNodeUpdateOneRequiredWithoutInputsNestedInput
  }

  export type CalculationInputUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
  }

  export type CalculationInputCreateManyInput = {
    id?: string
    cost_item_id: string
    node_id: string
    run_id?: string | null
    input_value: number
  }

  export type CalculationInputUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
  }

  export type CalculationInputUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
  }

  export type PhaseMasterCreateInput = {
    phase_master_id?: string
    name: string
    results?: CalculationResultCreateNestedManyWithoutPhaseInput
  }

  export type PhaseMasterUncheckedCreateInput = {
    phase_master_id?: string
    name: string
    results?: CalculationResultUncheckedCreateNestedManyWithoutPhaseInput
  }

  export type PhaseMasterUpdateInput = {
    phase_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    results?: CalculationResultUpdateManyWithoutPhaseNestedInput
  }

  export type PhaseMasterUncheckedUpdateInput = {
    phase_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    results?: CalculationResultUncheckedUpdateManyWithoutPhaseNestedInput
  }

  export type PhaseMasterCreateManyInput = {
    phase_master_id?: string
    name: string
  }

  export type PhaseMasterUpdateManyMutationInput = {
    phase_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type PhaseMasterUncheckedUpdateManyInput = {
    phase_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationResultCreateInput = {
    id?: string
    run_id?: string | null
    result_value: number
    type: string
    cost_item: CostItemCreateNestedOneWithoutResultsInput
    node: CalculationNodeCreateNestedOneWithoutResultsInput
    phase?: PhaseMasterCreateNestedOneWithoutResultsInput
  }

  export type CalculationResultUncheckedCreateInput = {
    id?: string
    run_id?: string | null
    node_id: string
    cost_item_id: string
    phase_master_id?: string | null
    result_value: number
    type: string
  }

  export type CalculationResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    cost_item?: CostItemUpdateOneRequiredWithoutResultsNestedInput
    node?: CalculationNodeUpdateOneRequiredWithoutResultsNestedInput
    phase?: PhaseMasterUpdateOneWithoutResultsNestedInput
  }

  export type CalculationResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_master_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationResultCreateManyInput = {
    id?: string
    run_id?: string | null
    node_id: string
    cost_item_id: string
    phase_master_id?: string | null
    result_value: number
    type: string
  }

  export type CalculationResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_master_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationDependencyCreateInput = {
    id?: string
    node_id: string
    depends_on_node_id: string
    phase_id?: string | null
    cost_item: CostItemCreateNestedOneWithoutDependenciesInput
  }

  export type CalculationDependencyUncheckedCreateInput = {
    id?: string
    node_id: string
    depends_on_node_id: string
    cost_item_id: string
    phase_id?: string | null
  }

  export type CalculationDependencyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    depends_on_node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    cost_item?: CostItemUpdateOneRequiredWithoutDependenciesNestedInput
  }

  export type CalculationDependencyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    depends_on_node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CalculationDependencyCreateManyInput = {
    id?: string
    node_id: string
    depends_on_node_id: string
    cost_item_id: string
    phase_id?: string | null
  }

  export type CalculationDependencyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    depends_on_node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CalculationDependencyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    depends_on_node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CalculationFormulaCreateInput = {
    formula_id?: string
    node_id: string
    phase_id?: string | null
    dsl_expression: string
    version?: string | null
    effective_from?: Date | string | null
    effective_to?: Date | string | null
    cost_item: CostItemCreateNestedOneWithoutFormulasInput
  }

  export type CalculationFormulaUncheckedCreateInput = {
    formula_id?: string
    node_id: string
    cost_item_id: string
    phase_id?: string | null
    dsl_expression: string
    version?: string | null
    effective_from?: Date | string | null
    effective_to?: Date | string | null
  }

  export type CalculationFormulaUpdateInput = {
    formula_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    dsl_expression?: StringFieldUpdateOperationsInput | string
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effective_from?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    effective_to?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cost_item?: CostItemUpdateOneRequiredWithoutFormulasNestedInput
  }

  export type CalculationFormulaUncheckedUpdateInput = {
    formula_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    dsl_expression?: StringFieldUpdateOperationsInput | string
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effective_from?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    effective_to?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CalculationFormulaCreateManyInput = {
    formula_id?: string
    node_id: string
    cost_item_id: string
    phase_id?: string | null
    dsl_expression: string
    version?: string | null
    effective_from?: Date | string | null
    effective_to?: Date | string | null
  }

  export type CalculationFormulaUpdateManyMutationInput = {
    formula_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    dsl_expression?: StringFieldUpdateOperationsInput | string
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effective_from?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    effective_to?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CalculationFormulaUncheckedUpdateManyInput = {
    formula_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    dsl_expression?: StringFieldUpdateOperationsInput | string
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effective_from?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    effective_to?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type MineOperationalYearListRelationFilter = {
    every?: MineOperationalYearWhereInput
    some?: MineOperationalYearWhereInput
    none?: MineOperationalYearWhereInput
  }

  export type CostItemListRelationFilter = {
    every?: CostItemWhereInput
    some?: CostItemWhereInput
    none?: CostItemWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type MineOperationalYearOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CostItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MineCountOrderByAggregateInput = {
    mine_id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    location?: SortOrder
    created_at?: SortOrder
  }

  export type MineMaxOrderByAggregateInput = {
    mine_id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    location?: SortOrder
    created_at?: SortOrder
  }

  export type MineMinOrderByAggregateInput = {
    mine_id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    location?: SortOrder
    created_at?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type MineScalarRelationFilter = {
    is?: MineWhereInput
    isNot?: MineWhereInput
  }

  export type MineOperationalYearCountOrderByAggregateInput = {
    id?: SortOrder
    mine_id?: SortOrder
    year?: SortOrder
    is_active?: SortOrder
  }

  export type MineOperationalYearAvgOrderByAggregateInput = {
    year?: SortOrder
  }

  export type MineOperationalYearMaxOrderByAggregateInput = {
    id?: SortOrder
    mine_id?: SortOrder
    year?: SortOrder
    is_active?: SortOrder
  }

  export type MineOperationalYearMinOrderByAggregateInput = {
    id?: SortOrder
    mine_id?: SortOrder
    year?: SortOrder
    is_active?: SortOrder
  }

  export type MineOperationalYearSumOrderByAggregateInput = {
    year?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type FunctionMasterListRelationFilter = {
    every?: FunctionMasterWhereInput
    some?: FunctionMasterWhereInput
    none?: FunctionMasterWhereInput
  }

  export type FunctionMasterOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EntityMasterCountOrderByAggregateInput = {
    entity_master_id?: SortOrder
    name?: SortOrder
  }

  export type EntityMasterMaxOrderByAggregateInput = {
    entity_master_id?: SortOrder
    name?: SortOrder
  }

  export type EntityMasterMinOrderByAggregateInput = {
    entity_master_id?: SortOrder
    name?: SortOrder
  }

  export type EntityMasterScalarRelationFilter = {
    is?: EntityMasterWhereInput
    isNot?: EntityMasterWhereInput
  }

  export type FunctionMasterCountOrderByAggregateInput = {
    function_master_id?: SortOrder
    entity_master_id?: SortOrder
    function_name?: SortOrder
  }

  export type FunctionMasterMaxOrderByAggregateInput = {
    function_master_id?: SortOrder
    entity_master_id?: SortOrder
    function_name?: SortOrder
  }

  export type FunctionMasterMinOrderByAggregateInput = {
    function_master_id?: SortOrder
    entity_master_id?: SortOrder
    function_name?: SortOrder
  }

  export type FunctionMasterScalarRelationFilter = {
    is?: FunctionMasterWhereInput
    isNot?: FunctionMasterWhereInput
  }

  export type CalculationInputListRelationFilter = {
    every?: CalculationInputWhereInput
    some?: CalculationInputWhereInput
    none?: CalculationInputWhereInput
  }

  export type CalculationResultListRelationFilter = {
    every?: CalculationResultWhereInput
    some?: CalculationResultWhereInput
    none?: CalculationResultWhereInput
  }

  export type CalculationDependencyListRelationFilter = {
    every?: CalculationDependencyWhereInput
    some?: CalculationDependencyWhereInput
    none?: CalculationDependencyWhereInput
  }

  export type CalculationFormulaListRelationFilter = {
    every?: CalculationFormulaWhereInput
    some?: CalculationFormulaWhereInput
    none?: CalculationFormulaWhereInput
  }

  export type CalculationInputOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CalculationResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CalculationDependencyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CalculationFormulaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CostItemCountOrderByAggregateInput = {
    cost_item_id?: SortOrder
    function_master_id?: SortOrder
    mine_id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    created_at?: SortOrder
  }

  export type CostItemMaxOrderByAggregateInput = {
    cost_item_id?: SortOrder
    function_master_id?: SortOrder
    mine_id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    created_at?: SortOrder
  }

  export type CostItemMinOrderByAggregateInput = {
    cost_item_id?: SortOrder
    function_master_id?: SortOrder
    mine_id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    created_at?: SortOrder
  }

  export type CalculationNodeCountOrderByAggregateInput = {
    node_id?: SortOrder
    name?: SortOrder
    node_type?: SortOrder
  }

  export type CalculationNodeMaxOrderByAggregateInput = {
    node_id?: SortOrder
    name?: SortOrder
    node_type?: SortOrder
  }

  export type CalculationNodeMinOrderByAggregateInput = {
    node_id?: SortOrder
    name?: SortOrder
    node_type?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type CostItemScalarRelationFilter = {
    is?: CostItemWhereInput
    isNot?: CostItemWhereInput
  }

  export type CalculationNodeScalarRelationFilter = {
    is?: CalculationNodeWhereInput
    isNot?: CalculationNodeWhereInput
  }

  export type CalculationInputCountOrderByAggregateInput = {
    id?: SortOrder
    cost_item_id?: SortOrder
    node_id?: SortOrder
    run_id?: SortOrder
    input_value?: SortOrder
  }

  export type CalculationInputAvgOrderByAggregateInput = {
    input_value?: SortOrder
  }

  export type CalculationInputMaxOrderByAggregateInput = {
    id?: SortOrder
    cost_item_id?: SortOrder
    node_id?: SortOrder
    run_id?: SortOrder
    input_value?: SortOrder
  }

  export type CalculationInputMinOrderByAggregateInput = {
    id?: SortOrder
    cost_item_id?: SortOrder
    node_id?: SortOrder
    run_id?: SortOrder
    input_value?: SortOrder
  }

  export type CalculationInputSumOrderByAggregateInput = {
    input_value?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type PhaseMasterCountOrderByAggregateInput = {
    phase_master_id?: SortOrder
    name?: SortOrder
  }

  export type PhaseMasterMaxOrderByAggregateInput = {
    phase_master_id?: SortOrder
    name?: SortOrder
  }

  export type PhaseMasterMinOrderByAggregateInput = {
    phase_master_id?: SortOrder
    name?: SortOrder
  }

  export type PhaseMasterNullableScalarRelationFilter = {
    is?: PhaseMasterWhereInput | null
    isNot?: PhaseMasterWhereInput | null
  }

  export type CalculationResultCountOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_master_id?: SortOrder
    result_value?: SortOrder
    type?: SortOrder
  }

  export type CalculationResultAvgOrderByAggregateInput = {
    result_value?: SortOrder
  }

  export type CalculationResultMaxOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_master_id?: SortOrder
    result_value?: SortOrder
    type?: SortOrder
  }

  export type CalculationResultMinOrderByAggregateInput = {
    id?: SortOrder
    run_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_master_id?: SortOrder
    result_value?: SortOrder
    type?: SortOrder
  }

  export type CalculationResultSumOrderByAggregateInput = {
    result_value?: SortOrder
  }

  export type CalculationDependencyCountOrderByAggregateInput = {
    id?: SortOrder
    node_id?: SortOrder
    depends_on_node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrder
  }

  export type CalculationDependencyMaxOrderByAggregateInput = {
    id?: SortOrder
    node_id?: SortOrder
    depends_on_node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrder
  }

  export type CalculationDependencyMinOrderByAggregateInput = {
    id?: SortOrder
    node_id?: SortOrder
    depends_on_node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type CalculationFormulaCountOrderByAggregateInput = {
    formula_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrder
    dsl_expression?: SortOrder
    version?: SortOrder
    effective_from?: SortOrder
    effective_to?: SortOrder
  }

  export type CalculationFormulaMaxOrderByAggregateInput = {
    formula_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrder
    dsl_expression?: SortOrder
    version?: SortOrder
    effective_from?: SortOrder
    effective_to?: SortOrder
  }

  export type CalculationFormulaMinOrderByAggregateInput = {
    formula_id?: SortOrder
    node_id?: SortOrder
    cost_item_id?: SortOrder
    phase_id?: SortOrder
    dsl_expression?: SortOrder
    version?: SortOrder
    effective_from?: SortOrder
    effective_to?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type MineOperationalYearCreateNestedManyWithoutMineInput = {
    create?: XOR<MineOperationalYearCreateWithoutMineInput, MineOperationalYearUncheckedCreateWithoutMineInput> | MineOperationalYearCreateWithoutMineInput[] | MineOperationalYearUncheckedCreateWithoutMineInput[]
    connectOrCreate?: MineOperationalYearCreateOrConnectWithoutMineInput | MineOperationalYearCreateOrConnectWithoutMineInput[]
    createMany?: MineOperationalYearCreateManyMineInputEnvelope
    connect?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
  }

  export type CostItemCreateNestedManyWithoutMineInput = {
    create?: XOR<CostItemCreateWithoutMineInput, CostItemUncheckedCreateWithoutMineInput> | CostItemCreateWithoutMineInput[] | CostItemUncheckedCreateWithoutMineInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutMineInput | CostItemCreateOrConnectWithoutMineInput[]
    createMany?: CostItemCreateManyMineInputEnvelope
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
  }

  export type MineOperationalYearUncheckedCreateNestedManyWithoutMineInput = {
    create?: XOR<MineOperationalYearCreateWithoutMineInput, MineOperationalYearUncheckedCreateWithoutMineInput> | MineOperationalYearCreateWithoutMineInput[] | MineOperationalYearUncheckedCreateWithoutMineInput[]
    connectOrCreate?: MineOperationalYearCreateOrConnectWithoutMineInput | MineOperationalYearCreateOrConnectWithoutMineInput[]
    createMany?: MineOperationalYearCreateManyMineInputEnvelope
    connect?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
  }

  export type CostItemUncheckedCreateNestedManyWithoutMineInput = {
    create?: XOR<CostItemCreateWithoutMineInput, CostItemUncheckedCreateWithoutMineInput> | CostItemCreateWithoutMineInput[] | CostItemUncheckedCreateWithoutMineInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutMineInput | CostItemCreateOrConnectWithoutMineInput[]
    createMany?: CostItemCreateManyMineInputEnvelope
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type MineOperationalYearUpdateManyWithoutMineNestedInput = {
    create?: XOR<MineOperationalYearCreateWithoutMineInput, MineOperationalYearUncheckedCreateWithoutMineInput> | MineOperationalYearCreateWithoutMineInput[] | MineOperationalYearUncheckedCreateWithoutMineInput[]
    connectOrCreate?: MineOperationalYearCreateOrConnectWithoutMineInput | MineOperationalYearCreateOrConnectWithoutMineInput[]
    upsert?: MineOperationalYearUpsertWithWhereUniqueWithoutMineInput | MineOperationalYearUpsertWithWhereUniqueWithoutMineInput[]
    createMany?: MineOperationalYearCreateManyMineInputEnvelope
    set?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    disconnect?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    delete?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    connect?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    update?: MineOperationalYearUpdateWithWhereUniqueWithoutMineInput | MineOperationalYearUpdateWithWhereUniqueWithoutMineInput[]
    updateMany?: MineOperationalYearUpdateManyWithWhereWithoutMineInput | MineOperationalYearUpdateManyWithWhereWithoutMineInput[]
    deleteMany?: MineOperationalYearScalarWhereInput | MineOperationalYearScalarWhereInput[]
  }

  export type CostItemUpdateManyWithoutMineNestedInput = {
    create?: XOR<CostItemCreateWithoutMineInput, CostItemUncheckedCreateWithoutMineInput> | CostItemCreateWithoutMineInput[] | CostItemUncheckedCreateWithoutMineInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutMineInput | CostItemCreateOrConnectWithoutMineInput[]
    upsert?: CostItemUpsertWithWhereUniqueWithoutMineInput | CostItemUpsertWithWhereUniqueWithoutMineInput[]
    createMany?: CostItemCreateManyMineInputEnvelope
    set?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    disconnect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    delete?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    update?: CostItemUpdateWithWhereUniqueWithoutMineInput | CostItemUpdateWithWhereUniqueWithoutMineInput[]
    updateMany?: CostItemUpdateManyWithWhereWithoutMineInput | CostItemUpdateManyWithWhereWithoutMineInput[]
    deleteMany?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
  }

  export type MineOperationalYearUncheckedUpdateManyWithoutMineNestedInput = {
    create?: XOR<MineOperationalYearCreateWithoutMineInput, MineOperationalYearUncheckedCreateWithoutMineInput> | MineOperationalYearCreateWithoutMineInput[] | MineOperationalYearUncheckedCreateWithoutMineInput[]
    connectOrCreate?: MineOperationalYearCreateOrConnectWithoutMineInput | MineOperationalYearCreateOrConnectWithoutMineInput[]
    upsert?: MineOperationalYearUpsertWithWhereUniqueWithoutMineInput | MineOperationalYearUpsertWithWhereUniqueWithoutMineInput[]
    createMany?: MineOperationalYearCreateManyMineInputEnvelope
    set?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    disconnect?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    delete?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    connect?: MineOperationalYearWhereUniqueInput | MineOperationalYearWhereUniqueInput[]
    update?: MineOperationalYearUpdateWithWhereUniqueWithoutMineInput | MineOperationalYearUpdateWithWhereUniqueWithoutMineInput[]
    updateMany?: MineOperationalYearUpdateManyWithWhereWithoutMineInput | MineOperationalYearUpdateManyWithWhereWithoutMineInput[]
    deleteMany?: MineOperationalYearScalarWhereInput | MineOperationalYearScalarWhereInput[]
  }

  export type CostItemUncheckedUpdateManyWithoutMineNestedInput = {
    create?: XOR<CostItemCreateWithoutMineInput, CostItemUncheckedCreateWithoutMineInput> | CostItemCreateWithoutMineInput[] | CostItemUncheckedCreateWithoutMineInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutMineInput | CostItemCreateOrConnectWithoutMineInput[]
    upsert?: CostItemUpsertWithWhereUniqueWithoutMineInput | CostItemUpsertWithWhereUniqueWithoutMineInput[]
    createMany?: CostItemCreateManyMineInputEnvelope
    set?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    disconnect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    delete?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    update?: CostItemUpdateWithWhereUniqueWithoutMineInput | CostItemUpdateWithWhereUniqueWithoutMineInput[]
    updateMany?: CostItemUpdateManyWithWhereWithoutMineInput | CostItemUpdateManyWithWhereWithoutMineInput[]
    deleteMany?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
  }

  export type MineCreateNestedOneWithoutOperational_yearsInput = {
    create?: XOR<MineCreateWithoutOperational_yearsInput, MineUncheckedCreateWithoutOperational_yearsInput>
    connectOrCreate?: MineCreateOrConnectWithoutOperational_yearsInput
    connect?: MineWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type MineUpdateOneRequiredWithoutOperational_yearsNestedInput = {
    create?: XOR<MineCreateWithoutOperational_yearsInput, MineUncheckedCreateWithoutOperational_yearsInput>
    connectOrCreate?: MineCreateOrConnectWithoutOperational_yearsInput
    upsert?: MineUpsertWithoutOperational_yearsInput
    connect?: MineWhereUniqueInput
    update?: XOR<XOR<MineUpdateToOneWithWhereWithoutOperational_yearsInput, MineUpdateWithoutOperational_yearsInput>, MineUncheckedUpdateWithoutOperational_yearsInput>
  }

  export type FunctionMasterCreateNestedManyWithoutEntityInput = {
    create?: XOR<FunctionMasterCreateWithoutEntityInput, FunctionMasterUncheckedCreateWithoutEntityInput> | FunctionMasterCreateWithoutEntityInput[] | FunctionMasterUncheckedCreateWithoutEntityInput[]
    connectOrCreate?: FunctionMasterCreateOrConnectWithoutEntityInput | FunctionMasterCreateOrConnectWithoutEntityInput[]
    createMany?: FunctionMasterCreateManyEntityInputEnvelope
    connect?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
  }

  export type FunctionMasterUncheckedCreateNestedManyWithoutEntityInput = {
    create?: XOR<FunctionMasterCreateWithoutEntityInput, FunctionMasterUncheckedCreateWithoutEntityInput> | FunctionMasterCreateWithoutEntityInput[] | FunctionMasterUncheckedCreateWithoutEntityInput[]
    connectOrCreate?: FunctionMasterCreateOrConnectWithoutEntityInput | FunctionMasterCreateOrConnectWithoutEntityInput[]
    createMany?: FunctionMasterCreateManyEntityInputEnvelope
    connect?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
  }

  export type FunctionMasterUpdateManyWithoutEntityNestedInput = {
    create?: XOR<FunctionMasterCreateWithoutEntityInput, FunctionMasterUncheckedCreateWithoutEntityInput> | FunctionMasterCreateWithoutEntityInput[] | FunctionMasterUncheckedCreateWithoutEntityInput[]
    connectOrCreate?: FunctionMasterCreateOrConnectWithoutEntityInput | FunctionMasterCreateOrConnectWithoutEntityInput[]
    upsert?: FunctionMasterUpsertWithWhereUniqueWithoutEntityInput | FunctionMasterUpsertWithWhereUniqueWithoutEntityInput[]
    createMany?: FunctionMasterCreateManyEntityInputEnvelope
    set?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    disconnect?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    delete?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    connect?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    update?: FunctionMasterUpdateWithWhereUniqueWithoutEntityInput | FunctionMasterUpdateWithWhereUniqueWithoutEntityInput[]
    updateMany?: FunctionMasterUpdateManyWithWhereWithoutEntityInput | FunctionMasterUpdateManyWithWhereWithoutEntityInput[]
    deleteMany?: FunctionMasterScalarWhereInput | FunctionMasterScalarWhereInput[]
  }

  export type FunctionMasterUncheckedUpdateManyWithoutEntityNestedInput = {
    create?: XOR<FunctionMasterCreateWithoutEntityInput, FunctionMasterUncheckedCreateWithoutEntityInput> | FunctionMasterCreateWithoutEntityInput[] | FunctionMasterUncheckedCreateWithoutEntityInput[]
    connectOrCreate?: FunctionMasterCreateOrConnectWithoutEntityInput | FunctionMasterCreateOrConnectWithoutEntityInput[]
    upsert?: FunctionMasterUpsertWithWhereUniqueWithoutEntityInput | FunctionMasterUpsertWithWhereUniqueWithoutEntityInput[]
    createMany?: FunctionMasterCreateManyEntityInputEnvelope
    set?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    disconnect?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    delete?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    connect?: FunctionMasterWhereUniqueInput | FunctionMasterWhereUniqueInput[]
    update?: FunctionMasterUpdateWithWhereUniqueWithoutEntityInput | FunctionMasterUpdateWithWhereUniqueWithoutEntityInput[]
    updateMany?: FunctionMasterUpdateManyWithWhereWithoutEntityInput | FunctionMasterUpdateManyWithWhereWithoutEntityInput[]
    deleteMany?: FunctionMasterScalarWhereInput | FunctionMasterScalarWhereInput[]
  }

  export type EntityMasterCreateNestedOneWithoutFunctionsInput = {
    create?: XOR<EntityMasterCreateWithoutFunctionsInput, EntityMasterUncheckedCreateWithoutFunctionsInput>
    connectOrCreate?: EntityMasterCreateOrConnectWithoutFunctionsInput
    connect?: EntityMasterWhereUniqueInput
  }

  export type CostItemCreateNestedManyWithoutFunctionInput = {
    create?: XOR<CostItemCreateWithoutFunctionInput, CostItemUncheckedCreateWithoutFunctionInput> | CostItemCreateWithoutFunctionInput[] | CostItemUncheckedCreateWithoutFunctionInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutFunctionInput | CostItemCreateOrConnectWithoutFunctionInput[]
    createMany?: CostItemCreateManyFunctionInputEnvelope
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
  }

  export type CostItemUncheckedCreateNestedManyWithoutFunctionInput = {
    create?: XOR<CostItemCreateWithoutFunctionInput, CostItemUncheckedCreateWithoutFunctionInput> | CostItemCreateWithoutFunctionInput[] | CostItemUncheckedCreateWithoutFunctionInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutFunctionInput | CostItemCreateOrConnectWithoutFunctionInput[]
    createMany?: CostItemCreateManyFunctionInputEnvelope
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
  }

  export type EntityMasterUpdateOneRequiredWithoutFunctionsNestedInput = {
    create?: XOR<EntityMasterCreateWithoutFunctionsInput, EntityMasterUncheckedCreateWithoutFunctionsInput>
    connectOrCreate?: EntityMasterCreateOrConnectWithoutFunctionsInput
    upsert?: EntityMasterUpsertWithoutFunctionsInput
    connect?: EntityMasterWhereUniqueInput
    update?: XOR<XOR<EntityMasterUpdateToOneWithWhereWithoutFunctionsInput, EntityMasterUpdateWithoutFunctionsInput>, EntityMasterUncheckedUpdateWithoutFunctionsInput>
  }

  export type CostItemUpdateManyWithoutFunctionNestedInput = {
    create?: XOR<CostItemCreateWithoutFunctionInput, CostItemUncheckedCreateWithoutFunctionInput> | CostItemCreateWithoutFunctionInput[] | CostItemUncheckedCreateWithoutFunctionInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutFunctionInput | CostItemCreateOrConnectWithoutFunctionInput[]
    upsert?: CostItemUpsertWithWhereUniqueWithoutFunctionInput | CostItemUpsertWithWhereUniqueWithoutFunctionInput[]
    createMany?: CostItemCreateManyFunctionInputEnvelope
    set?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    disconnect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    delete?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    update?: CostItemUpdateWithWhereUniqueWithoutFunctionInput | CostItemUpdateWithWhereUniqueWithoutFunctionInput[]
    updateMany?: CostItemUpdateManyWithWhereWithoutFunctionInput | CostItemUpdateManyWithWhereWithoutFunctionInput[]
    deleteMany?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
  }

  export type CostItemUncheckedUpdateManyWithoutFunctionNestedInput = {
    create?: XOR<CostItemCreateWithoutFunctionInput, CostItemUncheckedCreateWithoutFunctionInput> | CostItemCreateWithoutFunctionInput[] | CostItemUncheckedCreateWithoutFunctionInput[]
    connectOrCreate?: CostItemCreateOrConnectWithoutFunctionInput | CostItemCreateOrConnectWithoutFunctionInput[]
    upsert?: CostItemUpsertWithWhereUniqueWithoutFunctionInput | CostItemUpsertWithWhereUniqueWithoutFunctionInput[]
    createMany?: CostItemCreateManyFunctionInputEnvelope
    set?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    disconnect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    delete?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    connect?: CostItemWhereUniqueInput | CostItemWhereUniqueInput[]
    update?: CostItemUpdateWithWhereUniqueWithoutFunctionInput | CostItemUpdateWithWhereUniqueWithoutFunctionInput[]
    updateMany?: CostItemUpdateManyWithWhereWithoutFunctionInput | CostItemUpdateManyWithWhereWithoutFunctionInput[]
    deleteMany?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
  }

  export type FunctionMasterCreateNestedOneWithoutCost_itemsInput = {
    create?: XOR<FunctionMasterCreateWithoutCost_itemsInput, FunctionMasterUncheckedCreateWithoutCost_itemsInput>
    connectOrCreate?: FunctionMasterCreateOrConnectWithoutCost_itemsInput
    connect?: FunctionMasterWhereUniqueInput
  }

  export type MineCreateNestedOneWithoutCost_itemsInput = {
    create?: XOR<MineCreateWithoutCost_itemsInput, MineUncheckedCreateWithoutCost_itemsInput>
    connectOrCreate?: MineCreateOrConnectWithoutCost_itemsInput
    connect?: MineWhereUniqueInput
  }

  export type CalculationInputCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationInputCreateWithoutCost_itemInput, CalculationInputUncheckedCreateWithoutCost_itemInput> | CalculationInputCreateWithoutCost_itemInput[] | CalculationInputUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutCost_itemInput | CalculationInputCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationInputCreateManyCost_itemInputEnvelope
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
  }

  export type CalculationResultCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationResultCreateWithoutCost_itemInput, CalculationResultUncheckedCreateWithoutCost_itemInput> | CalculationResultCreateWithoutCost_itemInput[] | CalculationResultUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutCost_itemInput | CalculationResultCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationResultCreateManyCost_itemInputEnvelope
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
  }

  export type CalculationDependencyCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationDependencyCreateWithoutCost_itemInput, CalculationDependencyUncheckedCreateWithoutCost_itemInput> | CalculationDependencyCreateWithoutCost_itemInput[] | CalculationDependencyUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationDependencyCreateOrConnectWithoutCost_itemInput | CalculationDependencyCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationDependencyCreateManyCost_itemInputEnvelope
    connect?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
  }

  export type CalculationFormulaCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationFormulaCreateWithoutCost_itemInput, CalculationFormulaUncheckedCreateWithoutCost_itemInput> | CalculationFormulaCreateWithoutCost_itemInput[] | CalculationFormulaUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationFormulaCreateOrConnectWithoutCost_itemInput | CalculationFormulaCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationFormulaCreateManyCost_itemInputEnvelope
    connect?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
  }

  export type CalculationInputUncheckedCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationInputCreateWithoutCost_itemInput, CalculationInputUncheckedCreateWithoutCost_itemInput> | CalculationInputCreateWithoutCost_itemInput[] | CalculationInputUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutCost_itemInput | CalculationInputCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationInputCreateManyCost_itemInputEnvelope
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
  }

  export type CalculationResultUncheckedCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationResultCreateWithoutCost_itemInput, CalculationResultUncheckedCreateWithoutCost_itemInput> | CalculationResultCreateWithoutCost_itemInput[] | CalculationResultUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutCost_itemInput | CalculationResultCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationResultCreateManyCost_itemInputEnvelope
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
  }

  export type CalculationDependencyUncheckedCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationDependencyCreateWithoutCost_itemInput, CalculationDependencyUncheckedCreateWithoutCost_itemInput> | CalculationDependencyCreateWithoutCost_itemInput[] | CalculationDependencyUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationDependencyCreateOrConnectWithoutCost_itemInput | CalculationDependencyCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationDependencyCreateManyCost_itemInputEnvelope
    connect?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
  }

  export type CalculationFormulaUncheckedCreateNestedManyWithoutCost_itemInput = {
    create?: XOR<CalculationFormulaCreateWithoutCost_itemInput, CalculationFormulaUncheckedCreateWithoutCost_itemInput> | CalculationFormulaCreateWithoutCost_itemInput[] | CalculationFormulaUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationFormulaCreateOrConnectWithoutCost_itemInput | CalculationFormulaCreateOrConnectWithoutCost_itemInput[]
    createMany?: CalculationFormulaCreateManyCost_itemInputEnvelope
    connect?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
  }

  export type FunctionMasterUpdateOneRequiredWithoutCost_itemsNestedInput = {
    create?: XOR<FunctionMasterCreateWithoutCost_itemsInput, FunctionMasterUncheckedCreateWithoutCost_itemsInput>
    connectOrCreate?: FunctionMasterCreateOrConnectWithoutCost_itemsInput
    upsert?: FunctionMasterUpsertWithoutCost_itemsInput
    connect?: FunctionMasterWhereUniqueInput
    update?: XOR<XOR<FunctionMasterUpdateToOneWithWhereWithoutCost_itemsInput, FunctionMasterUpdateWithoutCost_itemsInput>, FunctionMasterUncheckedUpdateWithoutCost_itemsInput>
  }

  export type MineUpdateOneRequiredWithoutCost_itemsNestedInput = {
    create?: XOR<MineCreateWithoutCost_itemsInput, MineUncheckedCreateWithoutCost_itemsInput>
    connectOrCreate?: MineCreateOrConnectWithoutCost_itemsInput
    upsert?: MineUpsertWithoutCost_itemsInput
    connect?: MineWhereUniqueInput
    update?: XOR<XOR<MineUpdateToOneWithWhereWithoutCost_itemsInput, MineUpdateWithoutCost_itemsInput>, MineUncheckedUpdateWithoutCost_itemsInput>
  }

  export type CalculationInputUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationInputCreateWithoutCost_itemInput, CalculationInputUncheckedCreateWithoutCost_itemInput> | CalculationInputCreateWithoutCost_itemInput[] | CalculationInputUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutCost_itemInput | CalculationInputCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationInputUpsertWithWhereUniqueWithoutCost_itemInput | CalculationInputUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationInputCreateManyCost_itemInputEnvelope
    set?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    disconnect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    delete?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    update?: CalculationInputUpdateWithWhereUniqueWithoutCost_itemInput | CalculationInputUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationInputUpdateManyWithWhereWithoutCost_itemInput | CalculationInputUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationInputScalarWhereInput | CalculationInputScalarWhereInput[]
  }

  export type CalculationResultUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationResultCreateWithoutCost_itemInput, CalculationResultUncheckedCreateWithoutCost_itemInput> | CalculationResultCreateWithoutCost_itemInput[] | CalculationResultUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutCost_itemInput | CalculationResultCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationResultUpsertWithWhereUniqueWithoutCost_itemInput | CalculationResultUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationResultCreateManyCost_itemInputEnvelope
    set?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    disconnect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    delete?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    update?: CalculationResultUpdateWithWhereUniqueWithoutCost_itemInput | CalculationResultUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationResultUpdateManyWithWhereWithoutCost_itemInput | CalculationResultUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
  }

  export type CalculationDependencyUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationDependencyCreateWithoutCost_itemInput, CalculationDependencyUncheckedCreateWithoutCost_itemInput> | CalculationDependencyCreateWithoutCost_itemInput[] | CalculationDependencyUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationDependencyCreateOrConnectWithoutCost_itemInput | CalculationDependencyCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationDependencyUpsertWithWhereUniqueWithoutCost_itemInput | CalculationDependencyUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationDependencyCreateManyCost_itemInputEnvelope
    set?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    disconnect?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    delete?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    connect?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    update?: CalculationDependencyUpdateWithWhereUniqueWithoutCost_itemInput | CalculationDependencyUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationDependencyUpdateManyWithWhereWithoutCost_itemInput | CalculationDependencyUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationDependencyScalarWhereInput | CalculationDependencyScalarWhereInput[]
  }

  export type CalculationFormulaUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationFormulaCreateWithoutCost_itemInput, CalculationFormulaUncheckedCreateWithoutCost_itemInput> | CalculationFormulaCreateWithoutCost_itemInput[] | CalculationFormulaUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationFormulaCreateOrConnectWithoutCost_itemInput | CalculationFormulaCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationFormulaUpsertWithWhereUniqueWithoutCost_itemInput | CalculationFormulaUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationFormulaCreateManyCost_itemInputEnvelope
    set?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    disconnect?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    delete?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    connect?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    update?: CalculationFormulaUpdateWithWhereUniqueWithoutCost_itemInput | CalculationFormulaUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationFormulaUpdateManyWithWhereWithoutCost_itemInput | CalculationFormulaUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationFormulaScalarWhereInput | CalculationFormulaScalarWhereInput[]
  }

  export type CalculationInputUncheckedUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationInputCreateWithoutCost_itemInput, CalculationInputUncheckedCreateWithoutCost_itemInput> | CalculationInputCreateWithoutCost_itemInput[] | CalculationInputUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutCost_itemInput | CalculationInputCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationInputUpsertWithWhereUniqueWithoutCost_itemInput | CalculationInputUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationInputCreateManyCost_itemInputEnvelope
    set?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    disconnect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    delete?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    update?: CalculationInputUpdateWithWhereUniqueWithoutCost_itemInput | CalculationInputUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationInputUpdateManyWithWhereWithoutCost_itemInput | CalculationInputUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationInputScalarWhereInput | CalculationInputScalarWhereInput[]
  }

  export type CalculationResultUncheckedUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationResultCreateWithoutCost_itemInput, CalculationResultUncheckedCreateWithoutCost_itemInput> | CalculationResultCreateWithoutCost_itemInput[] | CalculationResultUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutCost_itemInput | CalculationResultCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationResultUpsertWithWhereUniqueWithoutCost_itemInput | CalculationResultUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationResultCreateManyCost_itemInputEnvelope
    set?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    disconnect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    delete?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    update?: CalculationResultUpdateWithWhereUniqueWithoutCost_itemInput | CalculationResultUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationResultUpdateManyWithWhereWithoutCost_itemInput | CalculationResultUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
  }

  export type CalculationDependencyUncheckedUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationDependencyCreateWithoutCost_itemInput, CalculationDependencyUncheckedCreateWithoutCost_itemInput> | CalculationDependencyCreateWithoutCost_itemInput[] | CalculationDependencyUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationDependencyCreateOrConnectWithoutCost_itemInput | CalculationDependencyCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationDependencyUpsertWithWhereUniqueWithoutCost_itemInput | CalculationDependencyUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationDependencyCreateManyCost_itemInputEnvelope
    set?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    disconnect?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    delete?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    connect?: CalculationDependencyWhereUniqueInput | CalculationDependencyWhereUniqueInput[]
    update?: CalculationDependencyUpdateWithWhereUniqueWithoutCost_itemInput | CalculationDependencyUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationDependencyUpdateManyWithWhereWithoutCost_itemInput | CalculationDependencyUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationDependencyScalarWhereInput | CalculationDependencyScalarWhereInput[]
  }

  export type CalculationFormulaUncheckedUpdateManyWithoutCost_itemNestedInput = {
    create?: XOR<CalculationFormulaCreateWithoutCost_itemInput, CalculationFormulaUncheckedCreateWithoutCost_itemInput> | CalculationFormulaCreateWithoutCost_itemInput[] | CalculationFormulaUncheckedCreateWithoutCost_itemInput[]
    connectOrCreate?: CalculationFormulaCreateOrConnectWithoutCost_itemInput | CalculationFormulaCreateOrConnectWithoutCost_itemInput[]
    upsert?: CalculationFormulaUpsertWithWhereUniqueWithoutCost_itemInput | CalculationFormulaUpsertWithWhereUniqueWithoutCost_itemInput[]
    createMany?: CalculationFormulaCreateManyCost_itemInputEnvelope
    set?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    disconnect?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    delete?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    connect?: CalculationFormulaWhereUniqueInput | CalculationFormulaWhereUniqueInput[]
    update?: CalculationFormulaUpdateWithWhereUniqueWithoutCost_itemInput | CalculationFormulaUpdateWithWhereUniqueWithoutCost_itemInput[]
    updateMany?: CalculationFormulaUpdateManyWithWhereWithoutCost_itemInput | CalculationFormulaUpdateManyWithWhereWithoutCost_itemInput[]
    deleteMany?: CalculationFormulaScalarWhereInput | CalculationFormulaScalarWhereInput[]
  }

  export type CalculationInputCreateNestedManyWithoutNodeInput = {
    create?: XOR<CalculationInputCreateWithoutNodeInput, CalculationInputUncheckedCreateWithoutNodeInput> | CalculationInputCreateWithoutNodeInput[] | CalculationInputUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutNodeInput | CalculationInputCreateOrConnectWithoutNodeInput[]
    createMany?: CalculationInputCreateManyNodeInputEnvelope
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
  }

  export type CalculationResultCreateNestedManyWithoutNodeInput = {
    create?: XOR<CalculationResultCreateWithoutNodeInput, CalculationResultUncheckedCreateWithoutNodeInput> | CalculationResultCreateWithoutNodeInput[] | CalculationResultUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutNodeInput | CalculationResultCreateOrConnectWithoutNodeInput[]
    createMany?: CalculationResultCreateManyNodeInputEnvelope
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
  }

  export type CalculationInputUncheckedCreateNestedManyWithoutNodeInput = {
    create?: XOR<CalculationInputCreateWithoutNodeInput, CalculationInputUncheckedCreateWithoutNodeInput> | CalculationInputCreateWithoutNodeInput[] | CalculationInputUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutNodeInput | CalculationInputCreateOrConnectWithoutNodeInput[]
    createMany?: CalculationInputCreateManyNodeInputEnvelope
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
  }

  export type CalculationResultUncheckedCreateNestedManyWithoutNodeInput = {
    create?: XOR<CalculationResultCreateWithoutNodeInput, CalculationResultUncheckedCreateWithoutNodeInput> | CalculationResultCreateWithoutNodeInput[] | CalculationResultUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutNodeInput | CalculationResultCreateOrConnectWithoutNodeInput[]
    createMany?: CalculationResultCreateManyNodeInputEnvelope
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
  }

  export type CalculationInputUpdateManyWithoutNodeNestedInput = {
    create?: XOR<CalculationInputCreateWithoutNodeInput, CalculationInputUncheckedCreateWithoutNodeInput> | CalculationInputCreateWithoutNodeInput[] | CalculationInputUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutNodeInput | CalculationInputCreateOrConnectWithoutNodeInput[]
    upsert?: CalculationInputUpsertWithWhereUniqueWithoutNodeInput | CalculationInputUpsertWithWhereUniqueWithoutNodeInput[]
    createMany?: CalculationInputCreateManyNodeInputEnvelope
    set?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    disconnect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    delete?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    update?: CalculationInputUpdateWithWhereUniqueWithoutNodeInput | CalculationInputUpdateWithWhereUniqueWithoutNodeInput[]
    updateMany?: CalculationInputUpdateManyWithWhereWithoutNodeInput | CalculationInputUpdateManyWithWhereWithoutNodeInput[]
    deleteMany?: CalculationInputScalarWhereInput | CalculationInputScalarWhereInput[]
  }

  export type CalculationResultUpdateManyWithoutNodeNestedInput = {
    create?: XOR<CalculationResultCreateWithoutNodeInput, CalculationResultUncheckedCreateWithoutNodeInput> | CalculationResultCreateWithoutNodeInput[] | CalculationResultUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutNodeInput | CalculationResultCreateOrConnectWithoutNodeInput[]
    upsert?: CalculationResultUpsertWithWhereUniqueWithoutNodeInput | CalculationResultUpsertWithWhereUniqueWithoutNodeInput[]
    createMany?: CalculationResultCreateManyNodeInputEnvelope
    set?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    disconnect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    delete?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    update?: CalculationResultUpdateWithWhereUniqueWithoutNodeInput | CalculationResultUpdateWithWhereUniqueWithoutNodeInput[]
    updateMany?: CalculationResultUpdateManyWithWhereWithoutNodeInput | CalculationResultUpdateManyWithWhereWithoutNodeInput[]
    deleteMany?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
  }

  export type CalculationInputUncheckedUpdateManyWithoutNodeNestedInput = {
    create?: XOR<CalculationInputCreateWithoutNodeInput, CalculationInputUncheckedCreateWithoutNodeInput> | CalculationInputCreateWithoutNodeInput[] | CalculationInputUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationInputCreateOrConnectWithoutNodeInput | CalculationInputCreateOrConnectWithoutNodeInput[]
    upsert?: CalculationInputUpsertWithWhereUniqueWithoutNodeInput | CalculationInputUpsertWithWhereUniqueWithoutNodeInput[]
    createMany?: CalculationInputCreateManyNodeInputEnvelope
    set?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    disconnect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    delete?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    connect?: CalculationInputWhereUniqueInput | CalculationInputWhereUniqueInput[]
    update?: CalculationInputUpdateWithWhereUniqueWithoutNodeInput | CalculationInputUpdateWithWhereUniqueWithoutNodeInput[]
    updateMany?: CalculationInputUpdateManyWithWhereWithoutNodeInput | CalculationInputUpdateManyWithWhereWithoutNodeInput[]
    deleteMany?: CalculationInputScalarWhereInput | CalculationInputScalarWhereInput[]
  }

  export type CalculationResultUncheckedUpdateManyWithoutNodeNestedInput = {
    create?: XOR<CalculationResultCreateWithoutNodeInput, CalculationResultUncheckedCreateWithoutNodeInput> | CalculationResultCreateWithoutNodeInput[] | CalculationResultUncheckedCreateWithoutNodeInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutNodeInput | CalculationResultCreateOrConnectWithoutNodeInput[]
    upsert?: CalculationResultUpsertWithWhereUniqueWithoutNodeInput | CalculationResultUpsertWithWhereUniqueWithoutNodeInput[]
    createMany?: CalculationResultCreateManyNodeInputEnvelope
    set?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    disconnect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    delete?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    update?: CalculationResultUpdateWithWhereUniqueWithoutNodeInput | CalculationResultUpdateWithWhereUniqueWithoutNodeInput[]
    updateMany?: CalculationResultUpdateManyWithWhereWithoutNodeInput | CalculationResultUpdateManyWithWhereWithoutNodeInput[]
    deleteMany?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
  }

  export type CostItemCreateNestedOneWithoutInputsInput = {
    create?: XOR<CostItemCreateWithoutInputsInput, CostItemUncheckedCreateWithoutInputsInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutInputsInput
    connect?: CostItemWhereUniqueInput
  }

  export type CalculationNodeCreateNestedOneWithoutInputsInput = {
    create?: XOR<CalculationNodeCreateWithoutInputsInput, CalculationNodeUncheckedCreateWithoutInputsInput>
    connectOrCreate?: CalculationNodeCreateOrConnectWithoutInputsInput
    connect?: CalculationNodeWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CostItemUpdateOneRequiredWithoutInputsNestedInput = {
    create?: XOR<CostItemCreateWithoutInputsInput, CostItemUncheckedCreateWithoutInputsInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutInputsInput
    upsert?: CostItemUpsertWithoutInputsInput
    connect?: CostItemWhereUniqueInput
    update?: XOR<XOR<CostItemUpdateToOneWithWhereWithoutInputsInput, CostItemUpdateWithoutInputsInput>, CostItemUncheckedUpdateWithoutInputsInput>
  }

  export type CalculationNodeUpdateOneRequiredWithoutInputsNestedInput = {
    create?: XOR<CalculationNodeCreateWithoutInputsInput, CalculationNodeUncheckedCreateWithoutInputsInput>
    connectOrCreate?: CalculationNodeCreateOrConnectWithoutInputsInput
    upsert?: CalculationNodeUpsertWithoutInputsInput
    connect?: CalculationNodeWhereUniqueInput
    update?: XOR<XOR<CalculationNodeUpdateToOneWithWhereWithoutInputsInput, CalculationNodeUpdateWithoutInputsInput>, CalculationNodeUncheckedUpdateWithoutInputsInput>
  }

  export type CalculationResultCreateNestedManyWithoutPhaseInput = {
    create?: XOR<CalculationResultCreateWithoutPhaseInput, CalculationResultUncheckedCreateWithoutPhaseInput> | CalculationResultCreateWithoutPhaseInput[] | CalculationResultUncheckedCreateWithoutPhaseInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutPhaseInput | CalculationResultCreateOrConnectWithoutPhaseInput[]
    createMany?: CalculationResultCreateManyPhaseInputEnvelope
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
  }

  export type CalculationResultUncheckedCreateNestedManyWithoutPhaseInput = {
    create?: XOR<CalculationResultCreateWithoutPhaseInput, CalculationResultUncheckedCreateWithoutPhaseInput> | CalculationResultCreateWithoutPhaseInput[] | CalculationResultUncheckedCreateWithoutPhaseInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutPhaseInput | CalculationResultCreateOrConnectWithoutPhaseInput[]
    createMany?: CalculationResultCreateManyPhaseInputEnvelope
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
  }

  export type CalculationResultUpdateManyWithoutPhaseNestedInput = {
    create?: XOR<CalculationResultCreateWithoutPhaseInput, CalculationResultUncheckedCreateWithoutPhaseInput> | CalculationResultCreateWithoutPhaseInput[] | CalculationResultUncheckedCreateWithoutPhaseInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutPhaseInput | CalculationResultCreateOrConnectWithoutPhaseInput[]
    upsert?: CalculationResultUpsertWithWhereUniqueWithoutPhaseInput | CalculationResultUpsertWithWhereUniqueWithoutPhaseInput[]
    createMany?: CalculationResultCreateManyPhaseInputEnvelope
    set?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    disconnect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    delete?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    update?: CalculationResultUpdateWithWhereUniqueWithoutPhaseInput | CalculationResultUpdateWithWhereUniqueWithoutPhaseInput[]
    updateMany?: CalculationResultUpdateManyWithWhereWithoutPhaseInput | CalculationResultUpdateManyWithWhereWithoutPhaseInput[]
    deleteMany?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
  }

  export type CalculationResultUncheckedUpdateManyWithoutPhaseNestedInput = {
    create?: XOR<CalculationResultCreateWithoutPhaseInput, CalculationResultUncheckedCreateWithoutPhaseInput> | CalculationResultCreateWithoutPhaseInput[] | CalculationResultUncheckedCreateWithoutPhaseInput[]
    connectOrCreate?: CalculationResultCreateOrConnectWithoutPhaseInput | CalculationResultCreateOrConnectWithoutPhaseInput[]
    upsert?: CalculationResultUpsertWithWhereUniqueWithoutPhaseInput | CalculationResultUpsertWithWhereUniqueWithoutPhaseInput[]
    createMany?: CalculationResultCreateManyPhaseInputEnvelope
    set?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    disconnect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    delete?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    connect?: CalculationResultWhereUniqueInput | CalculationResultWhereUniqueInput[]
    update?: CalculationResultUpdateWithWhereUniqueWithoutPhaseInput | CalculationResultUpdateWithWhereUniqueWithoutPhaseInput[]
    updateMany?: CalculationResultUpdateManyWithWhereWithoutPhaseInput | CalculationResultUpdateManyWithWhereWithoutPhaseInput[]
    deleteMany?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
  }

  export type CostItemCreateNestedOneWithoutResultsInput = {
    create?: XOR<CostItemCreateWithoutResultsInput, CostItemUncheckedCreateWithoutResultsInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutResultsInput
    connect?: CostItemWhereUniqueInput
  }

  export type CalculationNodeCreateNestedOneWithoutResultsInput = {
    create?: XOR<CalculationNodeCreateWithoutResultsInput, CalculationNodeUncheckedCreateWithoutResultsInput>
    connectOrCreate?: CalculationNodeCreateOrConnectWithoutResultsInput
    connect?: CalculationNodeWhereUniqueInput
  }

  export type PhaseMasterCreateNestedOneWithoutResultsInput = {
    create?: XOR<PhaseMasterCreateWithoutResultsInput, PhaseMasterUncheckedCreateWithoutResultsInput>
    connectOrCreate?: PhaseMasterCreateOrConnectWithoutResultsInput
    connect?: PhaseMasterWhereUniqueInput
  }

  export type CostItemUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<CostItemCreateWithoutResultsInput, CostItemUncheckedCreateWithoutResultsInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutResultsInput
    upsert?: CostItemUpsertWithoutResultsInput
    connect?: CostItemWhereUniqueInput
    update?: XOR<XOR<CostItemUpdateToOneWithWhereWithoutResultsInput, CostItemUpdateWithoutResultsInput>, CostItemUncheckedUpdateWithoutResultsInput>
  }

  export type CalculationNodeUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<CalculationNodeCreateWithoutResultsInput, CalculationNodeUncheckedCreateWithoutResultsInput>
    connectOrCreate?: CalculationNodeCreateOrConnectWithoutResultsInput
    upsert?: CalculationNodeUpsertWithoutResultsInput
    connect?: CalculationNodeWhereUniqueInput
    update?: XOR<XOR<CalculationNodeUpdateToOneWithWhereWithoutResultsInput, CalculationNodeUpdateWithoutResultsInput>, CalculationNodeUncheckedUpdateWithoutResultsInput>
  }

  export type PhaseMasterUpdateOneWithoutResultsNestedInput = {
    create?: XOR<PhaseMasterCreateWithoutResultsInput, PhaseMasterUncheckedCreateWithoutResultsInput>
    connectOrCreate?: PhaseMasterCreateOrConnectWithoutResultsInput
    upsert?: PhaseMasterUpsertWithoutResultsInput
    disconnect?: PhaseMasterWhereInput | boolean
    delete?: PhaseMasterWhereInput | boolean
    connect?: PhaseMasterWhereUniqueInput
    update?: XOR<XOR<PhaseMasterUpdateToOneWithWhereWithoutResultsInput, PhaseMasterUpdateWithoutResultsInput>, PhaseMasterUncheckedUpdateWithoutResultsInput>
  }

  export type CostItemCreateNestedOneWithoutDependenciesInput = {
    create?: XOR<CostItemCreateWithoutDependenciesInput, CostItemUncheckedCreateWithoutDependenciesInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutDependenciesInput
    connect?: CostItemWhereUniqueInput
  }

  export type CostItemUpdateOneRequiredWithoutDependenciesNestedInput = {
    create?: XOR<CostItemCreateWithoutDependenciesInput, CostItemUncheckedCreateWithoutDependenciesInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutDependenciesInput
    upsert?: CostItemUpsertWithoutDependenciesInput
    connect?: CostItemWhereUniqueInput
    update?: XOR<XOR<CostItemUpdateToOneWithWhereWithoutDependenciesInput, CostItemUpdateWithoutDependenciesInput>, CostItemUncheckedUpdateWithoutDependenciesInput>
  }

  export type CostItemCreateNestedOneWithoutFormulasInput = {
    create?: XOR<CostItemCreateWithoutFormulasInput, CostItemUncheckedCreateWithoutFormulasInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutFormulasInput
    connect?: CostItemWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type CostItemUpdateOneRequiredWithoutFormulasNestedInput = {
    create?: XOR<CostItemCreateWithoutFormulasInput, CostItemUncheckedCreateWithoutFormulasInput>
    connectOrCreate?: CostItemCreateOrConnectWithoutFormulasInput
    upsert?: CostItemUpsertWithoutFormulasInput
    connect?: CostItemWhereUniqueInput
    update?: XOR<XOR<CostItemUpdateToOneWithWhereWithoutFormulasInput, CostItemUpdateWithoutFormulasInput>, CostItemUncheckedUpdateWithoutFormulasInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type MineOperationalYearCreateWithoutMineInput = {
    id?: string
    year: number
    is_active?: string
  }

  export type MineOperationalYearUncheckedCreateWithoutMineInput = {
    id?: string
    year: number
    is_active?: string
  }

  export type MineOperationalYearCreateOrConnectWithoutMineInput = {
    where: MineOperationalYearWhereUniqueInput
    create: XOR<MineOperationalYearCreateWithoutMineInput, MineOperationalYearUncheckedCreateWithoutMineInput>
  }

  export type MineOperationalYearCreateManyMineInputEnvelope = {
    data: MineOperationalYearCreateManyMineInput | MineOperationalYearCreateManyMineInput[]
    skipDuplicates?: boolean
  }

  export type CostItemCreateWithoutMineInput = {
    cost_item_id?: string
    name: string
    category?: string | null
    created_at?: Date | string
    function: FunctionMasterCreateNestedOneWithoutCost_itemsInput
    inputs?: CalculationInputCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUncheckedCreateWithoutMineInput = {
    cost_item_id?: string
    function_master_id: string
    name: string
    category?: string | null
    created_at?: Date | string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultUncheckedCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyUncheckedCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaUncheckedCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemCreateOrConnectWithoutMineInput = {
    where: CostItemWhereUniqueInput
    create: XOR<CostItemCreateWithoutMineInput, CostItemUncheckedCreateWithoutMineInput>
  }

  export type CostItemCreateManyMineInputEnvelope = {
    data: CostItemCreateManyMineInput | CostItemCreateManyMineInput[]
    skipDuplicates?: boolean
  }

  export type MineOperationalYearUpsertWithWhereUniqueWithoutMineInput = {
    where: MineOperationalYearWhereUniqueInput
    update: XOR<MineOperationalYearUpdateWithoutMineInput, MineOperationalYearUncheckedUpdateWithoutMineInput>
    create: XOR<MineOperationalYearCreateWithoutMineInput, MineOperationalYearUncheckedCreateWithoutMineInput>
  }

  export type MineOperationalYearUpdateWithWhereUniqueWithoutMineInput = {
    where: MineOperationalYearWhereUniqueInput
    data: XOR<MineOperationalYearUpdateWithoutMineInput, MineOperationalYearUncheckedUpdateWithoutMineInput>
  }

  export type MineOperationalYearUpdateManyWithWhereWithoutMineInput = {
    where: MineOperationalYearScalarWhereInput
    data: XOR<MineOperationalYearUpdateManyMutationInput, MineOperationalYearUncheckedUpdateManyWithoutMineInput>
  }

  export type MineOperationalYearScalarWhereInput = {
    AND?: MineOperationalYearScalarWhereInput | MineOperationalYearScalarWhereInput[]
    OR?: MineOperationalYearScalarWhereInput[]
    NOT?: MineOperationalYearScalarWhereInput | MineOperationalYearScalarWhereInput[]
    id?: StringFilter<"MineOperationalYear"> | string
    mine_id?: StringFilter<"MineOperationalYear"> | string
    year?: IntFilter<"MineOperationalYear"> | number
    is_active?: StringFilter<"MineOperationalYear"> | string
  }

  export type CostItemUpsertWithWhereUniqueWithoutMineInput = {
    where: CostItemWhereUniqueInput
    update: XOR<CostItemUpdateWithoutMineInput, CostItemUncheckedUpdateWithoutMineInput>
    create: XOR<CostItemCreateWithoutMineInput, CostItemUncheckedCreateWithoutMineInput>
  }

  export type CostItemUpdateWithWhereUniqueWithoutMineInput = {
    where: CostItemWhereUniqueInput
    data: XOR<CostItemUpdateWithoutMineInput, CostItemUncheckedUpdateWithoutMineInput>
  }

  export type CostItemUpdateManyWithWhereWithoutMineInput = {
    where: CostItemScalarWhereInput
    data: XOR<CostItemUpdateManyMutationInput, CostItemUncheckedUpdateManyWithoutMineInput>
  }

  export type CostItemScalarWhereInput = {
    AND?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
    OR?: CostItemScalarWhereInput[]
    NOT?: CostItemScalarWhereInput | CostItemScalarWhereInput[]
    cost_item_id?: StringFilter<"CostItem"> | string
    function_master_id?: StringFilter<"CostItem"> | string
    mine_id?: StringFilter<"CostItem"> | string
    name?: StringFilter<"CostItem"> | string
    category?: StringNullableFilter<"CostItem"> | string | null
    created_at?: DateTimeFilter<"CostItem"> | Date | string
  }

  export type MineCreateWithoutOperational_yearsInput = {
    mine_id?: string
    name: string
    type?: string | null
    location?: string | null
    created_at?: Date | string
    cost_items?: CostItemCreateNestedManyWithoutMineInput
  }

  export type MineUncheckedCreateWithoutOperational_yearsInput = {
    mine_id?: string
    name: string
    type?: string | null
    location?: string | null
    created_at?: Date | string
    cost_items?: CostItemUncheckedCreateNestedManyWithoutMineInput
  }

  export type MineCreateOrConnectWithoutOperational_yearsInput = {
    where: MineWhereUniqueInput
    create: XOR<MineCreateWithoutOperational_yearsInput, MineUncheckedCreateWithoutOperational_yearsInput>
  }

  export type MineUpsertWithoutOperational_yearsInput = {
    update: XOR<MineUpdateWithoutOperational_yearsInput, MineUncheckedUpdateWithoutOperational_yearsInput>
    create: XOR<MineCreateWithoutOperational_yearsInput, MineUncheckedCreateWithoutOperational_yearsInput>
    where?: MineWhereInput
  }

  export type MineUpdateToOneWithWhereWithoutOperational_yearsInput = {
    where?: MineWhereInput
    data: XOR<MineUpdateWithoutOperational_yearsInput, MineUncheckedUpdateWithoutOperational_yearsInput>
  }

  export type MineUpdateWithoutOperational_yearsInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    cost_items?: CostItemUpdateManyWithoutMineNestedInput
  }

  export type MineUncheckedUpdateWithoutOperational_yearsInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    cost_items?: CostItemUncheckedUpdateManyWithoutMineNestedInput
  }

  export type FunctionMasterCreateWithoutEntityInput = {
    function_master_id?: string
    function_name: string
    cost_items?: CostItemCreateNestedManyWithoutFunctionInput
  }

  export type FunctionMasterUncheckedCreateWithoutEntityInput = {
    function_master_id?: string
    function_name: string
    cost_items?: CostItemUncheckedCreateNestedManyWithoutFunctionInput
  }

  export type FunctionMasterCreateOrConnectWithoutEntityInput = {
    where: FunctionMasterWhereUniqueInput
    create: XOR<FunctionMasterCreateWithoutEntityInput, FunctionMasterUncheckedCreateWithoutEntityInput>
  }

  export type FunctionMasterCreateManyEntityInputEnvelope = {
    data: FunctionMasterCreateManyEntityInput | FunctionMasterCreateManyEntityInput[]
    skipDuplicates?: boolean
  }

  export type FunctionMasterUpsertWithWhereUniqueWithoutEntityInput = {
    where: FunctionMasterWhereUniqueInput
    update: XOR<FunctionMasterUpdateWithoutEntityInput, FunctionMasterUncheckedUpdateWithoutEntityInput>
    create: XOR<FunctionMasterCreateWithoutEntityInput, FunctionMasterUncheckedCreateWithoutEntityInput>
  }

  export type FunctionMasterUpdateWithWhereUniqueWithoutEntityInput = {
    where: FunctionMasterWhereUniqueInput
    data: XOR<FunctionMasterUpdateWithoutEntityInput, FunctionMasterUncheckedUpdateWithoutEntityInput>
  }

  export type FunctionMasterUpdateManyWithWhereWithoutEntityInput = {
    where: FunctionMasterScalarWhereInput
    data: XOR<FunctionMasterUpdateManyMutationInput, FunctionMasterUncheckedUpdateManyWithoutEntityInput>
  }

  export type FunctionMasterScalarWhereInput = {
    AND?: FunctionMasterScalarWhereInput | FunctionMasterScalarWhereInput[]
    OR?: FunctionMasterScalarWhereInput[]
    NOT?: FunctionMasterScalarWhereInput | FunctionMasterScalarWhereInput[]
    function_master_id?: StringFilter<"FunctionMaster"> | string
    entity_master_id?: StringFilter<"FunctionMaster"> | string
    function_name?: StringFilter<"FunctionMaster"> | string
  }

  export type EntityMasterCreateWithoutFunctionsInput = {
    entity_master_id?: string
    name: string
  }

  export type EntityMasterUncheckedCreateWithoutFunctionsInput = {
    entity_master_id?: string
    name: string
  }

  export type EntityMasterCreateOrConnectWithoutFunctionsInput = {
    where: EntityMasterWhereUniqueInput
    create: XOR<EntityMasterCreateWithoutFunctionsInput, EntityMasterUncheckedCreateWithoutFunctionsInput>
  }

  export type CostItemCreateWithoutFunctionInput = {
    cost_item_id?: string
    name: string
    category?: string | null
    created_at?: Date | string
    mine: MineCreateNestedOneWithoutCost_itemsInput
    inputs?: CalculationInputCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUncheckedCreateWithoutFunctionInput = {
    cost_item_id?: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultUncheckedCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyUncheckedCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaUncheckedCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemCreateOrConnectWithoutFunctionInput = {
    where: CostItemWhereUniqueInput
    create: XOR<CostItemCreateWithoutFunctionInput, CostItemUncheckedCreateWithoutFunctionInput>
  }

  export type CostItemCreateManyFunctionInputEnvelope = {
    data: CostItemCreateManyFunctionInput | CostItemCreateManyFunctionInput[]
    skipDuplicates?: boolean
  }

  export type EntityMasterUpsertWithoutFunctionsInput = {
    update: XOR<EntityMasterUpdateWithoutFunctionsInput, EntityMasterUncheckedUpdateWithoutFunctionsInput>
    create: XOR<EntityMasterCreateWithoutFunctionsInput, EntityMasterUncheckedCreateWithoutFunctionsInput>
    where?: EntityMasterWhereInput
  }

  export type EntityMasterUpdateToOneWithWhereWithoutFunctionsInput = {
    where?: EntityMasterWhereInput
    data: XOR<EntityMasterUpdateWithoutFunctionsInput, EntityMasterUncheckedUpdateWithoutFunctionsInput>
  }

  export type EntityMasterUpdateWithoutFunctionsInput = {
    entity_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type EntityMasterUncheckedUpdateWithoutFunctionsInput = {
    entity_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type CostItemUpsertWithWhereUniqueWithoutFunctionInput = {
    where: CostItemWhereUniqueInput
    update: XOR<CostItemUpdateWithoutFunctionInput, CostItemUncheckedUpdateWithoutFunctionInput>
    create: XOR<CostItemCreateWithoutFunctionInput, CostItemUncheckedCreateWithoutFunctionInput>
  }

  export type CostItemUpdateWithWhereUniqueWithoutFunctionInput = {
    where: CostItemWhereUniqueInput
    data: XOR<CostItemUpdateWithoutFunctionInput, CostItemUncheckedUpdateWithoutFunctionInput>
  }

  export type CostItemUpdateManyWithWhereWithoutFunctionInput = {
    where: CostItemScalarWhereInput
    data: XOR<CostItemUpdateManyMutationInput, CostItemUncheckedUpdateManyWithoutFunctionInput>
  }

  export type FunctionMasterCreateWithoutCost_itemsInput = {
    function_master_id?: string
    function_name: string
    entity: EntityMasterCreateNestedOneWithoutFunctionsInput
  }

  export type FunctionMasterUncheckedCreateWithoutCost_itemsInput = {
    function_master_id?: string
    entity_master_id: string
    function_name: string
  }

  export type FunctionMasterCreateOrConnectWithoutCost_itemsInput = {
    where: FunctionMasterWhereUniqueInput
    create: XOR<FunctionMasterCreateWithoutCost_itemsInput, FunctionMasterUncheckedCreateWithoutCost_itemsInput>
  }

  export type MineCreateWithoutCost_itemsInput = {
    mine_id?: string
    name: string
    type?: string | null
    location?: string | null
    created_at?: Date | string
    operational_years?: MineOperationalYearCreateNestedManyWithoutMineInput
  }

  export type MineUncheckedCreateWithoutCost_itemsInput = {
    mine_id?: string
    name: string
    type?: string | null
    location?: string | null
    created_at?: Date | string
    operational_years?: MineOperationalYearUncheckedCreateNestedManyWithoutMineInput
  }

  export type MineCreateOrConnectWithoutCost_itemsInput = {
    where: MineWhereUniqueInput
    create: XOR<MineCreateWithoutCost_itemsInput, MineUncheckedCreateWithoutCost_itemsInput>
  }

  export type CalculationInputCreateWithoutCost_itemInput = {
    id?: string
    run_id?: string | null
    input_value: number
    node: CalculationNodeCreateNestedOneWithoutInputsInput
  }

  export type CalculationInputUncheckedCreateWithoutCost_itemInput = {
    id?: string
    node_id: string
    run_id?: string | null
    input_value: number
  }

  export type CalculationInputCreateOrConnectWithoutCost_itemInput = {
    where: CalculationInputWhereUniqueInput
    create: XOR<CalculationInputCreateWithoutCost_itemInput, CalculationInputUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationInputCreateManyCost_itemInputEnvelope = {
    data: CalculationInputCreateManyCost_itemInput | CalculationInputCreateManyCost_itemInput[]
    skipDuplicates?: boolean
  }

  export type CalculationResultCreateWithoutCost_itemInput = {
    id?: string
    run_id?: string | null
    result_value: number
    type: string
    node: CalculationNodeCreateNestedOneWithoutResultsInput
    phase?: PhaseMasterCreateNestedOneWithoutResultsInput
  }

  export type CalculationResultUncheckedCreateWithoutCost_itemInput = {
    id?: string
    run_id?: string | null
    node_id: string
    phase_master_id?: string | null
    result_value: number
    type: string
  }

  export type CalculationResultCreateOrConnectWithoutCost_itemInput = {
    where: CalculationResultWhereUniqueInput
    create: XOR<CalculationResultCreateWithoutCost_itemInput, CalculationResultUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationResultCreateManyCost_itemInputEnvelope = {
    data: CalculationResultCreateManyCost_itemInput | CalculationResultCreateManyCost_itemInput[]
    skipDuplicates?: boolean
  }

  export type CalculationDependencyCreateWithoutCost_itemInput = {
    id?: string
    node_id: string
    depends_on_node_id: string
    phase_id?: string | null
  }

  export type CalculationDependencyUncheckedCreateWithoutCost_itemInput = {
    id?: string
    node_id: string
    depends_on_node_id: string
    phase_id?: string | null
  }

  export type CalculationDependencyCreateOrConnectWithoutCost_itemInput = {
    where: CalculationDependencyWhereUniqueInput
    create: XOR<CalculationDependencyCreateWithoutCost_itemInput, CalculationDependencyUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationDependencyCreateManyCost_itemInputEnvelope = {
    data: CalculationDependencyCreateManyCost_itemInput | CalculationDependencyCreateManyCost_itemInput[]
    skipDuplicates?: boolean
  }

  export type CalculationFormulaCreateWithoutCost_itemInput = {
    formula_id?: string
    node_id: string
    phase_id?: string | null
    dsl_expression: string
    version?: string | null
    effective_from?: Date | string | null
    effective_to?: Date | string | null
  }

  export type CalculationFormulaUncheckedCreateWithoutCost_itemInput = {
    formula_id?: string
    node_id: string
    phase_id?: string | null
    dsl_expression: string
    version?: string | null
    effective_from?: Date | string | null
    effective_to?: Date | string | null
  }

  export type CalculationFormulaCreateOrConnectWithoutCost_itemInput = {
    where: CalculationFormulaWhereUniqueInput
    create: XOR<CalculationFormulaCreateWithoutCost_itemInput, CalculationFormulaUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationFormulaCreateManyCost_itemInputEnvelope = {
    data: CalculationFormulaCreateManyCost_itemInput | CalculationFormulaCreateManyCost_itemInput[]
    skipDuplicates?: boolean
  }

  export type FunctionMasterUpsertWithoutCost_itemsInput = {
    update: XOR<FunctionMasterUpdateWithoutCost_itemsInput, FunctionMasterUncheckedUpdateWithoutCost_itemsInput>
    create: XOR<FunctionMasterCreateWithoutCost_itemsInput, FunctionMasterUncheckedCreateWithoutCost_itemsInput>
    where?: FunctionMasterWhereInput
  }

  export type FunctionMasterUpdateToOneWithWhereWithoutCost_itemsInput = {
    where?: FunctionMasterWhereInput
    data: XOR<FunctionMasterUpdateWithoutCost_itemsInput, FunctionMasterUncheckedUpdateWithoutCost_itemsInput>
  }

  export type FunctionMasterUpdateWithoutCost_itemsInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
    entity?: EntityMasterUpdateOneRequiredWithoutFunctionsNestedInput
  }

  export type FunctionMasterUncheckedUpdateWithoutCost_itemsInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    entity_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
  }

  export type MineUpsertWithoutCost_itemsInput = {
    update: XOR<MineUpdateWithoutCost_itemsInput, MineUncheckedUpdateWithoutCost_itemsInput>
    create: XOR<MineCreateWithoutCost_itemsInput, MineUncheckedCreateWithoutCost_itemsInput>
    where?: MineWhereInput
  }

  export type MineUpdateToOneWithWhereWithoutCost_itemsInput = {
    where?: MineWhereInput
    data: XOR<MineUpdateWithoutCost_itemsInput, MineUncheckedUpdateWithoutCost_itemsInput>
  }

  export type MineUpdateWithoutCost_itemsInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    operational_years?: MineOperationalYearUpdateManyWithoutMineNestedInput
  }

  export type MineUncheckedUpdateWithoutCost_itemsInput = {
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    type?: NullableStringFieldUpdateOperationsInput | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    operational_years?: MineOperationalYearUncheckedUpdateManyWithoutMineNestedInput
  }

  export type CalculationInputUpsertWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationInputWhereUniqueInput
    update: XOR<CalculationInputUpdateWithoutCost_itemInput, CalculationInputUncheckedUpdateWithoutCost_itemInput>
    create: XOR<CalculationInputCreateWithoutCost_itemInput, CalculationInputUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationInputUpdateWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationInputWhereUniqueInput
    data: XOR<CalculationInputUpdateWithoutCost_itemInput, CalculationInputUncheckedUpdateWithoutCost_itemInput>
  }

  export type CalculationInputUpdateManyWithWhereWithoutCost_itemInput = {
    where: CalculationInputScalarWhereInput
    data: XOR<CalculationInputUpdateManyMutationInput, CalculationInputUncheckedUpdateManyWithoutCost_itemInput>
  }

  export type CalculationInputScalarWhereInput = {
    AND?: CalculationInputScalarWhereInput | CalculationInputScalarWhereInput[]
    OR?: CalculationInputScalarWhereInput[]
    NOT?: CalculationInputScalarWhereInput | CalculationInputScalarWhereInput[]
    id?: StringFilter<"CalculationInput"> | string
    cost_item_id?: StringFilter<"CalculationInput"> | string
    node_id?: StringFilter<"CalculationInput"> | string
    run_id?: StringNullableFilter<"CalculationInput"> | string | null
    input_value?: FloatFilter<"CalculationInput"> | number
  }

  export type CalculationResultUpsertWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationResultWhereUniqueInput
    update: XOR<CalculationResultUpdateWithoutCost_itemInput, CalculationResultUncheckedUpdateWithoutCost_itemInput>
    create: XOR<CalculationResultCreateWithoutCost_itemInput, CalculationResultUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationResultUpdateWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationResultWhereUniqueInput
    data: XOR<CalculationResultUpdateWithoutCost_itemInput, CalculationResultUncheckedUpdateWithoutCost_itemInput>
  }

  export type CalculationResultUpdateManyWithWhereWithoutCost_itemInput = {
    where: CalculationResultScalarWhereInput
    data: XOR<CalculationResultUpdateManyMutationInput, CalculationResultUncheckedUpdateManyWithoutCost_itemInput>
  }

  export type CalculationResultScalarWhereInput = {
    AND?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
    OR?: CalculationResultScalarWhereInput[]
    NOT?: CalculationResultScalarWhereInput | CalculationResultScalarWhereInput[]
    id?: StringFilter<"CalculationResult"> | string
    run_id?: StringNullableFilter<"CalculationResult"> | string | null
    node_id?: StringFilter<"CalculationResult"> | string
    cost_item_id?: StringFilter<"CalculationResult"> | string
    phase_master_id?: StringNullableFilter<"CalculationResult"> | string | null
    result_value?: FloatFilter<"CalculationResult"> | number
    type?: StringFilter<"CalculationResult"> | string
  }

  export type CalculationDependencyUpsertWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationDependencyWhereUniqueInput
    update: XOR<CalculationDependencyUpdateWithoutCost_itemInput, CalculationDependencyUncheckedUpdateWithoutCost_itemInput>
    create: XOR<CalculationDependencyCreateWithoutCost_itemInput, CalculationDependencyUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationDependencyUpdateWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationDependencyWhereUniqueInput
    data: XOR<CalculationDependencyUpdateWithoutCost_itemInput, CalculationDependencyUncheckedUpdateWithoutCost_itemInput>
  }

  export type CalculationDependencyUpdateManyWithWhereWithoutCost_itemInput = {
    where: CalculationDependencyScalarWhereInput
    data: XOR<CalculationDependencyUpdateManyMutationInput, CalculationDependencyUncheckedUpdateManyWithoutCost_itemInput>
  }

  export type CalculationDependencyScalarWhereInput = {
    AND?: CalculationDependencyScalarWhereInput | CalculationDependencyScalarWhereInput[]
    OR?: CalculationDependencyScalarWhereInput[]
    NOT?: CalculationDependencyScalarWhereInput | CalculationDependencyScalarWhereInput[]
    id?: StringFilter<"CalculationDependency"> | string
    node_id?: StringFilter<"CalculationDependency"> | string
    depends_on_node_id?: StringFilter<"CalculationDependency"> | string
    cost_item_id?: StringFilter<"CalculationDependency"> | string
    phase_id?: StringNullableFilter<"CalculationDependency"> | string | null
  }

  export type CalculationFormulaUpsertWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationFormulaWhereUniqueInput
    update: XOR<CalculationFormulaUpdateWithoutCost_itemInput, CalculationFormulaUncheckedUpdateWithoutCost_itemInput>
    create: XOR<CalculationFormulaCreateWithoutCost_itemInput, CalculationFormulaUncheckedCreateWithoutCost_itemInput>
  }

  export type CalculationFormulaUpdateWithWhereUniqueWithoutCost_itemInput = {
    where: CalculationFormulaWhereUniqueInput
    data: XOR<CalculationFormulaUpdateWithoutCost_itemInput, CalculationFormulaUncheckedUpdateWithoutCost_itemInput>
  }

  export type CalculationFormulaUpdateManyWithWhereWithoutCost_itemInput = {
    where: CalculationFormulaScalarWhereInput
    data: XOR<CalculationFormulaUpdateManyMutationInput, CalculationFormulaUncheckedUpdateManyWithoutCost_itemInput>
  }

  export type CalculationFormulaScalarWhereInput = {
    AND?: CalculationFormulaScalarWhereInput | CalculationFormulaScalarWhereInput[]
    OR?: CalculationFormulaScalarWhereInput[]
    NOT?: CalculationFormulaScalarWhereInput | CalculationFormulaScalarWhereInput[]
    formula_id?: StringFilter<"CalculationFormula"> | string
    node_id?: StringFilter<"CalculationFormula"> | string
    cost_item_id?: StringFilter<"CalculationFormula"> | string
    phase_id?: StringNullableFilter<"CalculationFormula"> | string | null
    dsl_expression?: StringFilter<"CalculationFormula"> | string
    version?: StringNullableFilter<"CalculationFormula"> | string | null
    effective_from?: DateTimeNullableFilter<"CalculationFormula"> | Date | string | null
    effective_to?: DateTimeNullableFilter<"CalculationFormula"> | Date | string | null
  }

  export type CalculationInputCreateWithoutNodeInput = {
    id?: string
    run_id?: string | null
    input_value: number
    cost_item: CostItemCreateNestedOneWithoutInputsInput
  }

  export type CalculationInputUncheckedCreateWithoutNodeInput = {
    id?: string
    cost_item_id: string
    run_id?: string | null
    input_value: number
  }

  export type CalculationInputCreateOrConnectWithoutNodeInput = {
    where: CalculationInputWhereUniqueInput
    create: XOR<CalculationInputCreateWithoutNodeInput, CalculationInputUncheckedCreateWithoutNodeInput>
  }

  export type CalculationInputCreateManyNodeInputEnvelope = {
    data: CalculationInputCreateManyNodeInput | CalculationInputCreateManyNodeInput[]
    skipDuplicates?: boolean
  }

  export type CalculationResultCreateWithoutNodeInput = {
    id?: string
    run_id?: string | null
    result_value: number
    type: string
    cost_item: CostItemCreateNestedOneWithoutResultsInput
    phase?: PhaseMasterCreateNestedOneWithoutResultsInput
  }

  export type CalculationResultUncheckedCreateWithoutNodeInput = {
    id?: string
    run_id?: string | null
    cost_item_id: string
    phase_master_id?: string | null
    result_value: number
    type: string
  }

  export type CalculationResultCreateOrConnectWithoutNodeInput = {
    where: CalculationResultWhereUniqueInput
    create: XOR<CalculationResultCreateWithoutNodeInput, CalculationResultUncheckedCreateWithoutNodeInput>
  }

  export type CalculationResultCreateManyNodeInputEnvelope = {
    data: CalculationResultCreateManyNodeInput | CalculationResultCreateManyNodeInput[]
    skipDuplicates?: boolean
  }

  export type CalculationInputUpsertWithWhereUniqueWithoutNodeInput = {
    where: CalculationInputWhereUniqueInput
    update: XOR<CalculationInputUpdateWithoutNodeInput, CalculationInputUncheckedUpdateWithoutNodeInput>
    create: XOR<CalculationInputCreateWithoutNodeInput, CalculationInputUncheckedCreateWithoutNodeInput>
  }

  export type CalculationInputUpdateWithWhereUniqueWithoutNodeInput = {
    where: CalculationInputWhereUniqueInput
    data: XOR<CalculationInputUpdateWithoutNodeInput, CalculationInputUncheckedUpdateWithoutNodeInput>
  }

  export type CalculationInputUpdateManyWithWhereWithoutNodeInput = {
    where: CalculationInputScalarWhereInput
    data: XOR<CalculationInputUpdateManyMutationInput, CalculationInputUncheckedUpdateManyWithoutNodeInput>
  }

  export type CalculationResultUpsertWithWhereUniqueWithoutNodeInput = {
    where: CalculationResultWhereUniqueInput
    update: XOR<CalculationResultUpdateWithoutNodeInput, CalculationResultUncheckedUpdateWithoutNodeInput>
    create: XOR<CalculationResultCreateWithoutNodeInput, CalculationResultUncheckedCreateWithoutNodeInput>
  }

  export type CalculationResultUpdateWithWhereUniqueWithoutNodeInput = {
    where: CalculationResultWhereUniqueInput
    data: XOR<CalculationResultUpdateWithoutNodeInput, CalculationResultUncheckedUpdateWithoutNodeInput>
  }

  export type CalculationResultUpdateManyWithWhereWithoutNodeInput = {
    where: CalculationResultScalarWhereInput
    data: XOR<CalculationResultUpdateManyMutationInput, CalculationResultUncheckedUpdateManyWithoutNodeInput>
  }

  export type CostItemCreateWithoutInputsInput = {
    cost_item_id?: string
    name: string
    category?: string | null
    created_at?: Date | string
    function: FunctionMasterCreateNestedOneWithoutCost_itemsInput
    mine: MineCreateNestedOneWithoutCost_itemsInput
    results?: CalculationResultCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUncheckedCreateWithoutInputsInput = {
    cost_item_id?: string
    function_master_id: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
    results?: CalculationResultUncheckedCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyUncheckedCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaUncheckedCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemCreateOrConnectWithoutInputsInput = {
    where: CostItemWhereUniqueInput
    create: XOR<CostItemCreateWithoutInputsInput, CostItemUncheckedCreateWithoutInputsInput>
  }

  export type CalculationNodeCreateWithoutInputsInput = {
    node_id?: string
    name: string
    node_type: string
    results?: CalculationResultCreateNestedManyWithoutNodeInput
  }

  export type CalculationNodeUncheckedCreateWithoutInputsInput = {
    node_id?: string
    name: string
    node_type: string
    results?: CalculationResultUncheckedCreateNestedManyWithoutNodeInput
  }

  export type CalculationNodeCreateOrConnectWithoutInputsInput = {
    where: CalculationNodeWhereUniqueInput
    create: XOR<CalculationNodeCreateWithoutInputsInput, CalculationNodeUncheckedCreateWithoutInputsInput>
  }

  export type CostItemUpsertWithoutInputsInput = {
    update: XOR<CostItemUpdateWithoutInputsInput, CostItemUncheckedUpdateWithoutInputsInput>
    create: XOR<CostItemCreateWithoutInputsInput, CostItemUncheckedCreateWithoutInputsInput>
    where?: CostItemWhereInput
  }

  export type CostItemUpdateToOneWithWhereWithoutInputsInput = {
    where?: CostItemWhereInput
    data: XOR<CostItemUpdateWithoutInputsInput, CostItemUncheckedUpdateWithoutInputsInput>
  }

  export type CostItemUpdateWithoutInputsInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    function?: FunctionMasterUpdateOneRequiredWithoutCost_itemsNestedInput
    mine?: MineUpdateOneRequiredWithoutCost_itemsNestedInput
    results?: CalculationResultUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateWithoutInputsInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: CalculationResultUncheckedUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUncheckedUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUncheckedUpdateManyWithoutCost_itemNestedInput
  }

  export type CalculationNodeUpsertWithoutInputsInput = {
    update: XOR<CalculationNodeUpdateWithoutInputsInput, CalculationNodeUncheckedUpdateWithoutInputsInput>
    create: XOR<CalculationNodeCreateWithoutInputsInput, CalculationNodeUncheckedCreateWithoutInputsInput>
    where?: CalculationNodeWhereInput
  }

  export type CalculationNodeUpdateToOneWithWhereWithoutInputsInput = {
    where?: CalculationNodeWhereInput
    data: XOR<CalculationNodeUpdateWithoutInputsInput, CalculationNodeUncheckedUpdateWithoutInputsInput>
  }

  export type CalculationNodeUpdateWithoutInputsInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
    results?: CalculationResultUpdateManyWithoutNodeNestedInput
  }

  export type CalculationNodeUncheckedUpdateWithoutInputsInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
    results?: CalculationResultUncheckedUpdateManyWithoutNodeNestedInput
  }

  export type CalculationResultCreateWithoutPhaseInput = {
    id?: string
    run_id?: string | null
    result_value: number
    type: string
    cost_item: CostItemCreateNestedOneWithoutResultsInput
    node: CalculationNodeCreateNestedOneWithoutResultsInput
  }

  export type CalculationResultUncheckedCreateWithoutPhaseInput = {
    id?: string
    run_id?: string | null
    node_id: string
    cost_item_id: string
    result_value: number
    type: string
  }

  export type CalculationResultCreateOrConnectWithoutPhaseInput = {
    where: CalculationResultWhereUniqueInput
    create: XOR<CalculationResultCreateWithoutPhaseInput, CalculationResultUncheckedCreateWithoutPhaseInput>
  }

  export type CalculationResultCreateManyPhaseInputEnvelope = {
    data: CalculationResultCreateManyPhaseInput | CalculationResultCreateManyPhaseInput[]
    skipDuplicates?: boolean
  }

  export type CalculationResultUpsertWithWhereUniqueWithoutPhaseInput = {
    where: CalculationResultWhereUniqueInput
    update: XOR<CalculationResultUpdateWithoutPhaseInput, CalculationResultUncheckedUpdateWithoutPhaseInput>
    create: XOR<CalculationResultCreateWithoutPhaseInput, CalculationResultUncheckedCreateWithoutPhaseInput>
  }

  export type CalculationResultUpdateWithWhereUniqueWithoutPhaseInput = {
    where: CalculationResultWhereUniqueInput
    data: XOR<CalculationResultUpdateWithoutPhaseInput, CalculationResultUncheckedUpdateWithoutPhaseInput>
  }

  export type CalculationResultUpdateManyWithWhereWithoutPhaseInput = {
    where: CalculationResultScalarWhereInput
    data: XOR<CalculationResultUpdateManyMutationInput, CalculationResultUncheckedUpdateManyWithoutPhaseInput>
  }

  export type CostItemCreateWithoutResultsInput = {
    cost_item_id?: string
    name: string
    category?: string | null
    created_at?: Date | string
    function: FunctionMasterCreateNestedOneWithoutCost_itemsInput
    mine: MineCreateNestedOneWithoutCost_itemsInput
    inputs?: CalculationInputCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUncheckedCreateWithoutResultsInput = {
    cost_item_id?: string
    function_master_id: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyUncheckedCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaUncheckedCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemCreateOrConnectWithoutResultsInput = {
    where: CostItemWhereUniqueInput
    create: XOR<CostItemCreateWithoutResultsInput, CostItemUncheckedCreateWithoutResultsInput>
  }

  export type CalculationNodeCreateWithoutResultsInput = {
    node_id?: string
    name: string
    node_type: string
    inputs?: CalculationInputCreateNestedManyWithoutNodeInput
  }

  export type CalculationNodeUncheckedCreateWithoutResultsInput = {
    node_id?: string
    name: string
    node_type: string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutNodeInput
  }

  export type CalculationNodeCreateOrConnectWithoutResultsInput = {
    where: CalculationNodeWhereUniqueInput
    create: XOR<CalculationNodeCreateWithoutResultsInput, CalculationNodeUncheckedCreateWithoutResultsInput>
  }

  export type PhaseMasterCreateWithoutResultsInput = {
    phase_master_id?: string
    name: string
  }

  export type PhaseMasterUncheckedCreateWithoutResultsInput = {
    phase_master_id?: string
    name: string
  }

  export type PhaseMasterCreateOrConnectWithoutResultsInput = {
    where: PhaseMasterWhereUniqueInput
    create: XOR<PhaseMasterCreateWithoutResultsInput, PhaseMasterUncheckedCreateWithoutResultsInput>
  }

  export type CostItemUpsertWithoutResultsInput = {
    update: XOR<CostItemUpdateWithoutResultsInput, CostItemUncheckedUpdateWithoutResultsInput>
    create: XOR<CostItemCreateWithoutResultsInput, CostItemUncheckedCreateWithoutResultsInput>
    where?: CostItemWhereInput
  }

  export type CostItemUpdateToOneWithWhereWithoutResultsInput = {
    where?: CostItemWhereInput
    data: XOR<CostItemUpdateWithoutResultsInput, CostItemUncheckedUpdateWithoutResultsInput>
  }

  export type CostItemUpdateWithoutResultsInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    function?: FunctionMasterUpdateOneRequiredWithoutCost_itemsNestedInput
    mine?: MineUpdateOneRequiredWithoutCost_itemsNestedInput
    inputs?: CalculationInputUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateWithoutResultsInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUncheckedUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUncheckedUpdateManyWithoutCost_itemNestedInput
  }

  export type CalculationNodeUpsertWithoutResultsInput = {
    update: XOR<CalculationNodeUpdateWithoutResultsInput, CalculationNodeUncheckedUpdateWithoutResultsInput>
    create: XOR<CalculationNodeCreateWithoutResultsInput, CalculationNodeUncheckedCreateWithoutResultsInput>
    where?: CalculationNodeWhereInput
  }

  export type CalculationNodeUpdateToOneWithWhereWithoutResultsInput = {
    where?: CalculationNodeWhereInput
    data: XOR<CalculationNodeUpdateWithoutResultsInput, CalculationNodeUncheckedUpdateWithoutResultsInput>
  }

  export type CalculationNodeUpdateWithoutResultsInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
    inputs?: CalculationInputUpdateManyWithoutNodeNestedInput
  }

  export type CalculationNodeUncheckedUpdateWithoutResultsInput = {
    node_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    node_type?: StringFieldUpdateOperationsInput | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutNodeNestedInput
  }

  export type PhaseMasterUpsertWithoutResultsInput = {
    update: XOR<PhaseMasterUpdateWithoutResultsInput, PhaseMasterUncheckedUpdateWithoutResultsInput>
    create: XOR<PhaseMasterCreateWithoutResultsInput, PhaseMasterUncheckedCreateWithoutResultsInput>
    where?: PhaseMasterWhereInput
  }

  export type PhaseMasterUpdateToOneWithWhereWithoutResultsInput = {
    where?: PhaseMasterWhereInput
    data: XOR<PhaseMasterUpdateWithoutResultsInput, PhaseMasterUncheckedUpdateWithoutResultsInput>
  }

  export type PhaseMasterUpdateWithoutResultsInput = {
    phase_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type PhaseMasterUncheckedUpdateWithoutResultsInput = {
    phase_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type CostItemCreateWithoutDependenciesInput = {
    cost_item_id?: string
    name: string
    category?: string | null
    created_at?: Date | string
    function: FunctionMasterCreateNestedOneWithoutCost_itemsInput
    mine: MineCreateNestedOneWithoutCost_itemsInput
    inputs?: CalculationInputCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUncheckedCreateWithoutDependenciesInput = {
    cost_item_id?: string
    function_master_id: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultUncheckedCreateNestedManyWithoutCost_itemInput
    formulas?: CalculationFormulaUncheckedCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemCreateOrConnectWithoutDependenciesInput = {
    where: CostItemWhereUniqueInput
    create: XOR<CostItemCreateWithoutDependenciesInput, CostItemUncheckedCreateWithoutDependenciesInput>
  }

  export type CostItemUpsertWithoutDependenciesInput = {
    update: XOR<CostItemUpdateWithoutDependenciesInput, CostItemUncheckedUpdateWithoutDependenciesInput>
    create: XOR<CostItemCreateWithoutDependenciesInput, CostItemUncheckedCreateWithoutDependenciesInput>
    where?: CostItemWhereInput
  }

  export type CostItemUpdateToOneWithWhereWithoutDependenciesInput = {
    where?: CostItemWhereInput
    data: XOR<CostItemUpdateWithoutDependenciesInput, CostItemUncheckedUpdateWithoutDependenciesInput>
  }

  export type CostItemUpdateWithoutDependenciesInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    function?: FunctionMasterUpdateOneRequiredWithoutCost_itemsNestedInput
    mine?: MineUpdateOneRequiredWithoutCost_itemsNestedInput
    inputs?: CalculationInputUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateWithoutDependenciesInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUncheckedUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUncheckedUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemCreateWithoutFormulasInput = {
    cost_item_id?: string
    name: string
    category?: string | null
    created_at?: Date | string
    function: FunctionMasterCreateNestedOneWithoutCost_itemsInput
    mine: MineCreateNestedOneWithoutCost_itemsInput
    inputs?: CalculationInputCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemUncheckedCreateWithoutFormulasInput = {
    cost_item_id?: string
    function_master_id: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
    inputs?: CalculationInputUncheckedCreateNestedManyWithoutCost_itemInput
    results?: CalculationResultUncheckedCreateNestedManyWithoutCost_itemInput
    dependencies?: CalculationDependencyUncheckedCreateNestedManyWithoutCost_itemInput
  }

  export type CostItemCreateOrConnectWithoutFormulasInput = {
    where: CostItemWhereUniqueInput
    create: XOR<CostItemCreateWithoutFormulasInput, CostItemUncheckedCreateWithoutFormulasInput>
  }

  export type CostItemUpsertWithoutFormulasInput = {
    update: XOR<CostItemUpdateWithoutFormulasInput, CostItemUncheckedUpdateWithoutFormulasInput>
    create: XOR<CostItemCreateWithoutFormulasInput, CostItemUncheckedCreateWithoutFormulasInput>
    where?: CostItemWhereInput
  }

  export type CostItemUpdateToOneWithWhereWithoutFormulasInput = {
    where?: CostItemWhereInput
    data: XOR<CostItemUpdateWithoutFormulasInput, CostItemUncheckedUpdateWithoutFormulasInput>
  }

  export type CostItemUpdateWithoutFormulasInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    function?: FunctionMasterUpdateOneRequiredWithoutCost_itemsNestedInput
    mine?: MineUpdateOneRequiredWithoutCost_itemsNestedInput
    inputs?: CalculationInputUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateWithoutFormulasInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUncheckedUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUncheckedUpdateManyWithoutCost_itemNestedInput
  }

  export type MineOperationalYearCreateManyMineInput = {
    id?: string
    year: number
    is_active?: string
  }

  export type CostItemCreateManyMineInput = {
    cost_item_id?: string
    function_master_id: string
    name: string
    category?: string | null
    created_at?: Date | string
  }

  export type MineOperationalYearUpdateWithoutMineInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    is_active?: StringFieldUpdateOperationsInput | string
  }

  export type MineOperationalYearUncheckedUpdateWithoutMineInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    is_active?: StringFieldUpdateOperationsInput | string
  }

  export type MineOperationalYearUncheckedUpdateManyWithoutMineInput = {
    id?: StringFieldUpdateOperationsInput | string
    year?: IntFieldUpdateOperationsInput | number
    is_active?: StringFieldUpdateOperationsInput | string
  }

  export type CostItemUpdateWithoutMineInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    function?: FunctionMasterUpdateOneRequiredWithoutCost_itemsNestedInput
    inputs?: CalculationInputUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateWithoutMineInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUncheckedUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUncheckedUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUncheckedUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateManyWithoutMineInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    function_master_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionMasterCreateManyEntityInput = {
    function_master_id?: string
    function_name: string
  }

  export type FunctionMasterUpdateWithoutEntityInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
    cost_items?: CostItemUpdateManyWithoutFunctionNestedInput
  }

  export type FunctionMasterUncheckedUpdateWithoutEntityInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
    cost_items?: CostItemUncheckedUpdateManyWithoutFunctionNestedInput
  }

  export type FunctionMasterUncheckedUpdateManyWithoutEntityInput = {
    function_master_id?: StringFieldUpdateOperationsInput | string
    function_name?: StringFieldUpdateOperationsInput | string
  }

  export type CostItemCreateManyFunctionInput = {
    cost_item_id?: string
    mine_id: string
    name: string
    category?: string | null
    created_at?: Date | string
  }

  export type CostItemUpdateWithoutFunctionInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    mine?: MineUpdateOneRequiredWithoutCost_itemsNestedInput
    inputs?: CalculationInputUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateWithoutFunctionInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    inputs?: CalculationInputUncheckedUpdateManyWithoutCost_itemNestedInput
    results?: CalculationResultUncheckedUpdateManyWithoutCost_itemNestedInput
    dependencies?: CalculationDependencyUncheckedUpdateManyWithoutCost_itemNestedInput
    formulas?: CalculationFormulaUncheckedUpdateManyWithoutCost_itemNestedInput
  }

  export type CostItemUncheckedUpdateManyWithoutFunctionInput = {
    cost_item_id?: StringFieldUpdateOperationsInput | string
    mine_id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CalculationInputCreateManyCost_itemInput = {
    id?: string
    node_id: string
    run_id?: string | null
    input_value: number
  }

  export type CalculationResultCreateManyCost_itemInput = {
    id?: string
    run_id?: string | null
    node_id: string
    phase_master_id?: string | null
    result_value: number
    type: string
  }

  export type CalculationDependencyCreateManyCost_itemInput = {
    id?: string
    node_id: string
    depends_on_node_id: string
    phase_id?: string | null
  }

  export type CalculationFormulaCreateManyCost_itemInput = {
    formula_id?: string
    node_id: string
    phase_id?: string | null
    dsl_expression: string
    version?: string | null
    effective_from?: Date | string | null
    effective_to?: Date | string | null
  }

  export type CalculationInputUpdateWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
    node?: CalculationNodeUpdateOneRequiredWithoutInputsNestedInput
  }

  export type CalculationInputUncheckedUpdateWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
  }

  export type CalculationInputUncheckedUpdateManyWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
  }

  export type CalculationResultUpdateWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    node?: CalculationNodeUpdateOneRequiredWithoutResultsNestedInput
    phase?: PhaseMasterUpdateOneWithoutResultsNestedInput
  }

  export type CalculationResultUncheckedUpdateWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    node_id?: StringFieldUpdateOperationsInput | string
    phase_master_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationResultUncheckedUpdateManyWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    node_id?: StringFieldUpdateOperationsInput | string
    phase_master_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationDependencyUpdateWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    depends_on_node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CalculationDependencyUncheckedUpdateWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    depends_on_node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CalculationDependencyUncheckedUpdateManyWithoutCost_itemInput = {
    id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    depends_on_node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CalculationFormulaUpdateWithoutCost_itemInput = {
    formula_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    dsl_expression?: StringFieldUpdateOperationsInput | string
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effective_from?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    effective_to?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CalculationFormulaUncheckedUpdateWithoutCost_itemInput = {
    formula_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    dsl_expression?: StringFieldUpdateOperationsInput | string
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effective_from?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    effective_to?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CalculationFormulaUncheckedUpdateManyWithoutCost_itemInput = {
    formula_id?: StringFieldUpdateOperationsInput | string
    node_id?: StringFieldUpdateOperationsInput | string
    phase_id?: NullableStringFieldUpdateOperationsInput | string | null
    dsl_expression?: StringFieldUpdateOperationsInput | string
    version?: NullableStringFieldUpdateOperationsInput | string | null
    effective_from?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    effective_to?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CalculationInputCreateManyNodeInput = {
    id?: string
    cost_item_id: string
    run_id?: string | null
    input_value: number
  }

  export type CalculationResultCreateManyNodeInput = {
    id?: string
    run_id?: string | null
    cost_item_id: string
    phase_master_id?: string | null
    result_value: number
    type: string
  }

  export type CalculationInputUpdateWithoutNodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
    cost_item?: CostItemUpdateOneRequiredWithoutInputsNestedInput
  }

  export type CalculationInputUncheckedUpdateWithoutNodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
  }

  export type CalculationInputUncheckedUpdateManyWithoutNodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    input_value?: FloatFieldUpdateOperationsInput | number
  }

  export type CalculationResultUpdateWithoutNodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    cost_item?: CostItemUpdateOneRequiredWithoutResultsNestedInput
    phase?: PhaseMasterUpdateOneWithoutResultsNestedInput
  }

  export type CalculationResultUncheckedUpdateWithoutNodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_master_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationResultUncheckedUpdateManyWithoutNodeInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    cost_item_id?: StringFieldUpdateOperationsInput | string
    phase_master_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationResultCreateManyPhaseInput = {
    id?: string
    run_id?: string | null
    node_id: string
    cost_item_id: string
    result_value: number
    type: string
  }

  export type CalculationResultUpdateWithoutPhaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    cost_item?: CostItemUpdateOneRequiredWithoutResultsNestedInput
    node?: CalculationNodeUpdateOneRequiredWithoutResultsNestedInput
  }

  export type CalculationResultUncheckedUpdateWithoutPhaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }

  export type CalculationResultUncheckedUpdateManyWithoutPhaseInput = {
    id?: StringFieldUpdateOperationsInput | string
    run_id?: NullableStringFieldUpdateOperationsInput | string | null
    node_id?: StringFieldUpdateOperationsInput | string
    cost_item_id?: StringFieldUpdateOperationsInput | string
    result_value?: FloatFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}