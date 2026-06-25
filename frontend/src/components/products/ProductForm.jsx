import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const ProductForm = ({ product, onSubmit, onCancel }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (product) {
      reset(product);
    } else {
      reset({ name: '', category: '', price: '', stockQuantity: '', imageUrl: '', description: '' });
    }
  }, [product, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name *</label>
        <input
          {...register('name', { required: 'Name is required' })}
          className="mt-1 w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category *</label>
        <input
          {...register('category', { required: 'Category is required' })}
          className="mt-1 w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        />
        {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price ($) *</label>
          <input
            type="number"
            step="0.01"
            {...register('price', { required: 'Price is required', min: 0 })}
            className="mt-1 w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
          />
          {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Stock *</label>
          <input
            type="number"
            step="1"
            {...register('stockQuantity', { required: 'Stock is required', min: 0 })}
            className="mt-1 w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
          />
          {errors.stockQuantity && <p className="text-red-500 text-sm">{errors.stockQuantity.message}</p>}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Image URL</label>
        <input
          {...register('imageUrl')}
          className="mt-1 w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
          placeholder="https://example.com/image.jpg"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
        <textarea
          {...register('description')}
          rows="3"
          className="mt-1 w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {product ? 'Update' : 'Add'} Product
        </button>
      </div>
    </form>
  );
};

export default ProductForm;