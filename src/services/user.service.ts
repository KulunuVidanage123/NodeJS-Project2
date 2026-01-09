import { User } from "c:/Users/DELL/Downloads/NodeJS Project2/src/models/user.model"
export const getProfile = async (userId: string) => {
  const user = await User.findById(userId).select("-password");
  if (!user) throw new Error("User not found");
  return user;
};

export const updateProfile = async (userId: string, data: any) => {
  const user = await User.findByIdAndUpdate(userId, data, { new: true });
  if (!user) throw new Error("User not found");
  return user;
};
