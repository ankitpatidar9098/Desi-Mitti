Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      post 'auth/login', to: 'authentication#login'
      post 'auth/register', to: 'authentication#register'
      
      resources :products, only: [:index, :show]
      resources :orders, only: [:index, :create]
    end
  end
end
