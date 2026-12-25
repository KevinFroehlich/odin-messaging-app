class Message < ApplicationRecord
  belongs_to :messenger, class_name: "User"
  belongs_to :chat
end
