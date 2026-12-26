Rails.application.routes.draw do
  post "profile/create", to: "profiles#create"
  get "profile/show", to: "profiles#show"
  post "profile/edit", to: "profiles#edit"

  get "chat/messages/:id", to: "messages#show"
  post "chat/messages", to: "messages#create"

  get "chats/index"
  get "chats/:id", to: "chats#show"
  get "chat/chatters/:id", to: "chats#chatters"

  devise_for :users

  root "homepage#index"
  get "homepage/index"

  get "user/me", to: "user#me"
  get "user/index"

  post "chats/create"
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check
  get "*path", to: "homepage#index",
     constraints: ->(req) { !req.path.start_with?("/rails/active_storage") }

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"
end
