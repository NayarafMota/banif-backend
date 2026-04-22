import User from '#models/user'

export default class UserRepository {
  async findByEmail(email: string) {
    return await User.findBy('email', email)
  }
}