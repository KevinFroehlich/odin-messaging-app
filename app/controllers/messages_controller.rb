class MessagesController < ApplicationController
  def show
    chat = Chat.find(params[:id])
    messages = chat.messages

    render json: messages, include: {
    messenger: {
      only: [ :id, :email ]
    }
  }
  end

  def create
    message = current_user.messages.create(chat_id: params[:id], content: params[:content])
    render json: message, include: {
    messenger: {
      only: [ :id, :email ]
    }
  }
  end

  private
end
