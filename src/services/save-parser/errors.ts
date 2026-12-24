export class SpsvDecodeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SpsvDecodeError";
  }
}
