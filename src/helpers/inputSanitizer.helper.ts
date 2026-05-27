export type InputType =
  | "firstName"
  | "lastName"
  | "fullName"
  | "shortText"
  | "description"
  | "phone"
  | "email"
  | "url"
  | "postalCode"
  | "number"
  | "integer"
  | "decimal"
  | "hexColor";

type InputRule = {
  charPattern?: RegExp;
  maxLength?: number;
  sanitize?: (value: string) => string; // SOLO UX
};

interface SanitizedResult {
  value: string;
  wasSanitized: boolean;
  removedChars?: string[];
}

export class InputSanitizer {
  private static readonly RULES: Record<InputType, InputRule> = {
    firstName: {
      charPattern: /[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/,
      maxLength: 50,
      sanitize: (value) =>
        value.replace(/\b[a-záéíóúñ]/g, (c) => c.toUpperCase()), // UX
    },

    lastName: {
      charPattern: /[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/,
      maxLength: 50,
      sanitize: (value) =>
        value.replace(/\b[a-záéíóúñ]/g, (c) => c.toUpperCase()),
    },

    fullName: {
      charPattern: /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]/,
      maxLength: 100,
      sanitize: (value) =>
        value.replace(/\b[a-záéíóúñü]/g, (c) => c.toUpperCase()),
    },

    shortText: {
      charPattern: /[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ\s.,;:!?¿¡()-]/,
      maxLength: 100,
    },

    description: {
      charPattern: /[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ\s.,;:!?¿¡()'"-]/,
      maxLength: 500,
    },

    phone: {
      charPattern: /[0-9\s\-()]/,
      maxLength: 15,
      sanitize: (value) => {
        const cleaned = value.replace(/\D/g, "");
        if (cleaned.length <= 2) return cleaned;
        if (cleaned.length <= 6)
          return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`;
        if (cleaned.length <= 10)
          return `(${cleaned.slice(0, 2)}) ${cleaned.slice(
            2,
            6
          )}-${cleaned.slice(6)}`;
        return `(${cleaned.slice(0, 2)}) ${cleaned.slice(
          2,
          6
        )}-${cleaned.slice(6, 10)}`;
      },
    },

    email: {
      charPattern: /[a-zA-Z0-9._%+-@]/,
      maxLength: 100,
      // ❌ sin sanitize → Zod se encarga
    },

    url: {
      charPattern: /[a-zA-Z0-9._~:/?#\[\]@!$&'()*+,;=%-]/,
      maxLength: 500,
      // ❌ sin sanitize → Zod se encarga
    },

    postalCode: {
      charPattern: /[A-Za-z0-9\s-]/,
      maxLength: 10,
      sanitize: (value) => value.toUpperCase(), // UX opcional
    },

    number: {
      charPattern: /[0-9.-]/,
      maxLength: 20,
    },

    integer: {
      charPattern: /[0-9]/,
      maxLength: 20,
      sanitize: (value) => value.replace(/\D/g, ""),
    },

    decimal: {
      charPattern: /[0-9.]/,
      maxLength: 30,
      sanitize: (value) => {
        // Mantener solo dígitos y puntos, colapsando múltiples '.'.
        const cleaned = value.replace(/[^0-9.]/g, "");
        if (!cleaned) return "";

        const [intPartRaw, ...rest] = cleaned.split(".");
        const intPart = intPartRaw === "" ? "0" : intPartRaw;
        const frac = rest.join("").slice(0, 2); // UX: máximo 2 decimales

        return frac.length > 0 ? `${intPart}.${frac}` : intPart;
      },
    },

    hexColor: {
      charPattern: /[0-9A-Fa-f#]/,
      maxLength: 7,
      sanitize: (value) => value.toUpperCase(),
    },
  };

  static sanitize(value: string, type: InputType): SanitizedResult {
    const rule = this.RULES[type];
    const originalValue = value;

    const safeCharPattern = rule.charPattern
      ? new RegExp(rule.charPattern.source)
      : null;

    let processedValue = value;

    // UX: filtrar caracteres inválidos
    if (safeCharPattern) {
      processedValue = [...processedValue]
        .filter((char) => safeCharPattern.test(char))
        .join("");
    }

    // UX: formato visual
    if (rule.sanitize) {
      processedValue = rule.sanitize(processedValue);
    }

    // UX: límite de longitud
    const truncatedValue = rule.maxLength
      ? processedValue.slice(0, rule.maxLength)
      : processedValue;

    const removedChars = safeCharPattern
      ? [...originalValue].filter((char) => !safeCharPattern.test(char))
      : undefined;

    const wasSanitized =
      originalValue !== processedValue || processedValue !== truncatedValue;

    return {
      value: truncatedValue,
      wasSanitized,
      removedChars:
        removedChars && removedChars.length > 0 ? removedChars : undefined,
    };
  }

  // UX: formato visual de teléfono
  static formatPhone(value: string): string {
    const cleaned = value.replace(/\D/g, "");

    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 6)
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`;
    if (cleaned.length <= 10)
      return `(${cleaned.slice(0, 2)}) ${cleaned.slice(
        2,
        6
      )}-${cleaned.slice(6)}`;

    return `(${cleaned.slice(0, 2)}) ${cleaned.slice(
      2,
      6
    )}-${cleaned.slice(6, 10)}`;
  }

  static getRule(type: InputType): InputRule {
    return this.RULES[type];
  }
}