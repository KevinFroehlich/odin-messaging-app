class ChatsController < ApplicationController
  def index
    chatPartners = current_user.chats.flat_map do |chat|
      chat.users.where.not(id: current_user.id)
    end
    render json: chatPartners
  end

  def chatters
    chatters = Chat.find(params[:id]).users
    render json: chatters, include: :profile
  end

  def show
     chat = current_user.chats
                     .joins(:users)
                     .where(users: { id: params[:id] })
                     .first

    render json: chat
  end

  def create
    chat = Chat.new
    chat.chat_participants.build(user: current_user)
    chat.chat_participants.build(user_id: params[:user_id])
    if chat.save
        render json: chat
    else
        render json: { errors: chat.errors.full_messages },
              status: :unprocessable_entity
    end
  end
end
