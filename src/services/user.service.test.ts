import * as userService from "./user.service";
import { User } from "../models/user.model";

jest.mock("../models/user.model", () => ({
  __esModule: true,
  default: {
    findById: jest.fn(),
  },
}));

describe("User Service", () => {
  afterEach(() => jest.clearAllMocks());

  it("should throw error if user not found", async () => {
    (User.findById as jest.Mock).mockResolvedValue(null);

    await expect(
      userService.getProfile("123")
    ).rejects.toThrow("User not found");
  });
});
