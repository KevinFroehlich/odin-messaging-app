class UserController < ApplicationController
  def index
    users = User.all
    render json: users
  end

  def me
  user = current_user

  render json: user.as_json(
    include: {
      profile: {
        methods: [ :pic_url ]
      }
    }
  )
  end
end
