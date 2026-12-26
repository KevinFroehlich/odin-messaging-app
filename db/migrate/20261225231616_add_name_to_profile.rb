class AddNameToProfile < ActiveRecord::Migration[8.1]
  def change
    add_column :profiles, :name, :string
  end
end
