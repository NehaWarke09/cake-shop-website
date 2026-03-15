-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 08, 2026 at 05:35 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cakeshop`
--

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('Pending','Preparing','Delivered') DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `special_instructions` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `total_price`, `status`, `created_at`, `special_instructions`) VALUES
(1, 11, 52.00, 'Delivered', '2026-03-08 09:42:59', NULL),
(2, 11, 180.00, 'Preparing', '2026-03-08 10:07:48', NULL),
(3, 4, 90.00, 'Pending', '2026-03-08 10:23:51', NULL),
(4, 4, 104.00, 'Pending', '2026-03-08 13:51:36', ''),
(5, 4, 52.00, 'Pending', '2026-03-08 13:57:39', 'need veg cake ');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `quantity`, `price`) VALUES
(1, 1, 2, 1, 52.00),
(2, 2, 1, 4, 45.00),
(3, 3, 1, 2, 45.00),
(4, 4, 2, 2, 52.00),
(5, 5, 2, 1, 52.00);

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `category` varchar(100) DEFAULT 'Cake',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `price`, `description`, `image`, `category`, `created_at`) VALUES
(1, 'Classic Chocolate Cake', 145.00, 'Rich, moist chocolate sponge layered with velvety ganache and dark chocolate buttercream. A timeless indulgence for every chocolate lover.', 'cake_69ad51db58b5c.jpg', 'Chocolate', '2026-03-08 06:47:06'),
(2, 'Strawberry Dream Cake', 52.00, 'Light vanilla sponge filled with fresh strawberry compote and whipped cream, topped with glazed strawberries. A summer favourite.', 'cake_69ad51e82d690.jpg', 'Fruit', '2026-03-08 06:47:06'),
(3, 'Red Velvet Royale', 58.00, 'Iconic red velvet layers with tangy cream cheese frosting. Visually stunning and utterly delicious for any celebration.', 'cake_69ad5425c80f1.jpg', 'Classic', '2026-03-08 06:47:06'),
(4, 'Lemon Bliss Cake', 48.00, 'Zesty lemon sponge with lemon curd filling and silky lemon buttercream. Bright, fresh and perfectly balanced sweetness.', 'cake_69ad521cf25bd.jpg', 'Citrus', '2026-03-08 06:47:06'),
(5, 'Wedding White Cake', 95.00, 'Elegant multi-tier vanilla almond cake with smooth fondant and delicate floral details. Perfect for weddings and special occasions.', 'cake_69ad523c58798.jpg', 'Special', '2026-03-08 06:47:06'),
(6, 'Caramel Crunch Cake', 55.00, 'Salted caramel sponge layered with caramel buttercream, toffee shards and a generous house-made caramel drizzle on top.', 'cake_69ad524a3ce9e.jpg', 'Caramel', '2026-03-08 06:47:06'),
(7, 'Matcha Green Tea Cake', 60.00, 'Japanese-inspired matcha sponge with white chocolate cream and ceremonial matcha dusting. Elegant, unique and utterly delicious.', 'cake_69ad52a2ac376.jpg', 'Special', '2026-03-08 06:47:06'),
(8, 'Blueberry Cheesecake', 50.00, 'Creamy New York-style baked cheesecake on a buttery biscuit base, topped with a rich homemade blueberry compote.', 'cake_69ad52b358b5d.jpg', 'Cheesecake', '2026-03-08 06:47:06');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('owner','buyer') NOT NULL DEFAULT 'buyer',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(1, 'Shop Owner', 'owner@cakeshop.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'owner', '2026-03-08 06:47:06'),
(2, 'Jane Buyer', 'buyer@cakeshop.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'buyer', '2026-03-08 06:47:06'),
(3, 'Alice', 'alice@example.com', '$2y$10$f8YMJnnEOVoPzsZhALYAzeDE4fHtpw02cIGwa4PM83zwiFXGr8VEq', 'buyer', '2026-03-08 09:05:04'),
(4, 'neha', 'n@gmail.com', '$2y$10$VzCR5Y.wiT44CHmPTgkSR.qJdOXTBDVEZQlx7ZclL0IM5ePkNr3Ju', 'buyer', '2026-03-08 09:05:59'),
(9, 'Shop Owner', 'cake22@gmail.com', '$2y$10$i2qAabpvtJzUzgep3928auvaOWYr23SuQOYbXlfIIATV/dK4L2Em2', 'owner', '2026-03-08 09:30:31'),
(10, 'Shop Owner', 'cake3@gmail.com', '$2y$10$FgxDC4jUtNw9PrkOrj0aUOp63HeFpXPbofMvRgwvG5Bb4UG1ESyMu', 'buyer', '2026-03-08 09:41:14'),
(11, 'buyer', 'buyer@gmail.com', '$2y$10$Uq3Px7tCfjEYBmfu8Pjcvuo.xk7iHDRL73rAbMmM6p0BF54jDihDO', 'buyer', '2026-03-08 09:42:47');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
