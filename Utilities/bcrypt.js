import bcrypt from "bcryptjs";

export const hashpassword = async(pwd) => {
    const hashedPassword = await bcrypt.hash(pwd, 10)
    return hashedPassword
}