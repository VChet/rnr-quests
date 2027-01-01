export class SPSVDecodeError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "SPSVDecodeError";
  }
}
