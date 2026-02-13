class CreateProducts < ActiveRecord::Migration[8.0]
  def change
    create_table :products do |t|
      t.string :name
      t.text :description
      t.decimal :price, precision: 10, scale: 2
      t.integer :stock
      t.string :image_url
      t.references :category, null: true, foreign_key: true

      t.timestamps
    end
  end
end
