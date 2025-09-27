Star Stores

Star Stores is a modern e-commerce application that provides a seamless shopping experience for users. It features a clean and intuitive user interface, allowing users to browse products, add them to their cart, and check out.

## Features

-   **Product Browsing:** Users can browse a list of products, view product details, and see if a product is in stock.
-   **Shopping Cart:** Users can add products to their shopping cart, update the quantity of items, and remove items from the cart.
-   **User Authentication:** Users can create an account, log in, and log out. The application uses Supabase for authentication.
-   **Order History:** Authenticated users can view their order history.

## Admin Dashboard

Star Stores includes an admin dashboard that allows store administrators to manage products and orders.

### Admin Setup

To access the admin dashboard, a user must be marked as an admin. This can be done by following these steps:

1.  Sign up a new user through the registration form in the application.
2.  Go to your Supabase dashboard and navigate to the "Authentication" section. You should see the new user you just created.
3.  Copy the ID of the new user.
4.  Go to the `profiles` table in the "Table Editor."
5.  Find the row that corresponds to the new user's ID.
6.  Set the `is_admin` column for that user to `true`.

### Admin Functionality

The admin dashboard provides the following functionality:

-   **Product Management:** Admins can add new products, edit existing products, and delete products.
-   **Image Uploads:** Admins can upload product images directly from the admin dashboard.
-   **Stock Management:** Admins can mark products as "in stock" or "out of stock."
-   **Order Management:** Admins can view a list of all orders and their statuses.
