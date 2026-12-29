export class SPSVDecodeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SPSVDecodeError";
  }
}
