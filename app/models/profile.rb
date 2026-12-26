class Profile < ApplicationRecord
  has_one_attached :pic
  belongs_to :user

  def pic_url
    Rails.application.routes.url_helpers.rails_blob_path(pic, only_path: true) if pic.attached?
  end
end
