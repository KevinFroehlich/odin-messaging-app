class User < ApplicationRecord
  has_many :messages, foreign_key: :messenger_id
  has_many :chat_participants
  has_many :chats, through: :chat_participants
  has_one :profile
  # Include default devise modules. Others available are:
  # :confirmable, :lockable, :timeoutable, :trackable and :omniauthable
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable
end
