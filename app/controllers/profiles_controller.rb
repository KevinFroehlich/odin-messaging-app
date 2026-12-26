class ProfilesController < ApplicationController
  def show
    profile = current_user.profile
    render json: profile
  end
  def create
    profile = current_user.build_profile(profile_params)
    if profile.save
      render json: profile, status: :created
    end
  end

  def edit
    profile = current_user.profile
    if profile.update(profile_params)
      render json: profile, status: :created
    end
  end

  private
  def profile_params
    params.expect({ profile: [ :name, :location, :pic, :age, :gender, :postalcode, :occupation ] })
  end
end
