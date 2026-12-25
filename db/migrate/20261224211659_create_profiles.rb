class CreateProfiles < ActiveRecord::Migration[8.1]
  def change
    create_table :profiles do |t|
      t.references :user, null: false, foreign_key: true
      t.string :location
      t.integer :postalcode
      t.string :gender
      t.integer :age
      t.string :occupation

      t.timestamps
    end
  end
end
