CREATE DATABASE bike_store;
USE bike_store;

CREATE TABLE rol (
    id_rol INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(100)
);

INSERT INTO rol (id_rol, nombre_rol)
VALUES
(1, 'ADMINISTRADOR'),
(2, 'COMPRADOR');


CREATE TABLE categoria (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre_categoria VARCHAR(200)
);

INSERT INTO categoria VALUES
(1, 'Bicicleta Todo Terreno'),
(2, 'Bicicleta Eléctrica'),
(3, 'Bicicleta Infantil'),
(4, 'Bicicleta de Ruta'),
(5, 'Bicicleta Urbana');

CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR (200),
    apellido VARCHAR (200),
    cedula VARCHAR (200),
    correo VARCHAR (200) UNIQUE,
    telefono VARCHAR (200),
    contraseña VARCHAR (200),
    id_rol INT,
    FOREIGN KEY (id_rol) REFERENCES rol(id_rol)
);

INSERT INTO usuario (id_usuario, nombre, apellido, cedula, correo, telefono, contraseña, id_rol)
VALUES
(1, 'Amauri', 'Martinez', '1000000001', 'amauri@gmail.com', '3000000000', 'admin123', 1),
(2, 'Carlos', 'Pérez', '1000000002', 'carlos@gmail.com', '3101112233', 'carlos123', 2),
(3, 'Laura', 'Gómez', '1000000003', 'laura@gmail.com', '3152223344', 'laura123', 2),
(4, 'Sofía', 'Ramirez', '1000000004', 'sofia@gmail.com', '3203334455', 'sofia123', 2),
(5, 'Miguel', 'Torres', '1000000005', 'miguel@gmail.com', '3224445566', 'miguel123', 2);


CREATE TABLE producto (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    id_categoria INT,
    nombre VARCHAR (200),
    tipo VARCHAR (200),
    precio_producto DECIMAL (10,2),
    stock INT,
    imagen LONGTEXT,
    descripcion VARCHAR (200),
    entrada INT,
    salida INT,
    FOREIGN KEY (id_categoria) REFERENCES categoria (id_categoria)
);

INSERT INTO producto (
    id_producto, id_categoria, nombre, tipo, precio_producto,
    stock, imagen, descripcion, entrada, salida
) VALUES
(1, 1, 'MTB TITAN 7V', 'Todo Terreno', 1200, 10, 'diverso4.png', 'Bicicleta todo terreno GW', 10, 0),
(2, 1, 'MONKEY TITAN 7V', 'Todo Terreno', 1200, 10, 'Riprock 20.png', 'Bicicleta todo terreno GW', 10, 0),
(3, 1, 'MONTAÑA JAGUAR', 'Todo Terreno', 1200, 10, 'S-Works Tarmac SL8.png', 'Bicicleta todo terreno GW', 10, 0),
(4, 1, 'TRAVEL RIN 24', 'Todo Terreno', 1200, 10, 'S-Works Tarmac SL8.png', 'Bicicleta todo terreno GW', 10, 0),
(5, 1, '24P MONKEY ALUMINIO', 'Todo Terreno', 1200, 10, 'Turbo Tero 3.0.png', 'Bicicleta todo terreno GW', 10, 0),
(6, 1, 'MTB OCELOT RIN 29', 'Todo Terreno', 1200, 10, 'SantaCruz.png', 'Bicicleta todo terreno GW', 10, 0),
(7, 1, 'SCORPION ALUMINIO', 'Todo Terreno', 1200, 10, 'diverso4.png', 'Bicicleta todo terreno GW', 10, 0),
(8, 1, 'Lynx RIN 29', 'Todo Terreno', 1200, 10, 'S-Works Turbo Creo 2.png', 'Bicicleta todo terreno GW', 10, 0),
(9, 1, 'HAWK RIN 29', 'Todo Terreno', 1200, 10, 'Turbo Tero 3.0.png', 'Bicicleta todo terreno GW', 10, 0),
(10, 1, 'Wolf RIN 27', 'Todo Terreno', 1200, 10, 'diverso4.png', 'Bicicleta todo terreno GW', 10, 0),
(11, 2, 'GALAXY PLUS', 'Eléctrica', 2500, 10, 'Electro Bike.png', 'Bicicleta eléctrica Evobike', 10, 0),
(12, 2, 'POLAR', 'Eléctrica', 2500, 10, 'Electro Bike2.png', 'Bicicleta eléctrica Evobike', 10, 0),
(13, 2, 'PRIMAVERA', 'Eléctrica', 2500, 10, 'Electro Bike3.png', 'Bicicleta eléctrica Evobike', 10, 0),
(14, 2, 'AGUILA PRO', 'Eléctrica', 2500, 10, 'Electro Bike4.png', 'Bicicleta eléctrica Evobike', 10, 0),
(15, 2, 'SOL PRO', 'Eléctrica', 2500, 10, 'Electro Bike5.png', 'Bicicleta eléctrica Evobike', 10, 0),
(16, 2, 'RAYO', 'Eléctrica', 2500, 10, 'Electro Bike6.png', 'Bicicleta eléctrica Evobike', 10, 0),
(17, 2, 'URBAN', 'Eléctrica', 2500, 10, 'Electro Bike7.png', 'Bicicleta eléctrica Evobike', 10, 0),
(18, 2, 'JAGUAR', 'Eléctrica', 2500, 10, 'Electro Bike8.png', 'Bicicleta eléctrica Evobike', 10, 0),
(19, 2, 'ECLIPSE', 'Eléctrica', 2500, 10, 'Electro Bike9.png', 'Bicicleta eléctrica Evobike', 10, 0),
(20, 2, 'ROYO PRO', 'Eléctrica', 2500, 10, 'Electro Bike10.png', 'Bicicleta eléctrica Evobike', 10, 0),
(21, 2, 'ECO SMART', 'Eléctrica', 2500, 10, 'S-Works Tarmac SL8.png', 'Bicicleta eléctrica Canaan', 10, 0),
(22, 2, 'RAPID', 'Eléctrica', 2500, 10, 'Riprock 20.png', 'Bicicleta eléctrica Canaan', 10, 0),
(23, 2, 'SUPER SMART', 'Eléctrica', 2500, 10, 'SantaCruz.png', 'Bicicleta eléctrica Canaan', 10, 0),
(24, 2, 'BABY SMART', 'Eléctrica', 2500, 10, 'Turbo Tero 3.0.png', 'Bicicleta eléctrica Canaan', 10, 0),
(25, 2, 'ROCK', 'Eléctrica', 2500, 10, 'Electro Andantes.png', 'Bicicleta eléctrica Andantte', 10, 0),
(26, 2, 'FORZA', 'Eléctrica', 2500, 10, 'Electro Andantes2.png', 'Bicicleta eléctrica Andantte', 10, 0),
(27, 2, 'STORM', 'Eléctrica', 2500, 10, 'Electro Andantes3.png', 'Bicicleta eléctrica Andantte', 10, 0),
(28, 3, 'PUSH BIKE', 'Infantil', 800, 10, 'Infantil GW.png', 'Bicicleta infantil GW', 10, 0),
(29, 3, 'TRAVEL', 'Infantil', 800, 10, 'Infantil GW2.png', 'Bicicleta infantil GW', 10, 0),
(30, 3, 'TXT-650', 'Infantil', 800, 10, 'Infantil GW3.png', 'Bicicleta infantil GW', 10, 0),
(31, 3, 'DANCER', 'Infantil', 800, 10, 'Infantil GW4.png', 'Bicicleta infantil GW', 10, 0),
(32, 3, 'SHADOW', 'Infantil', 800, 10, 'Infantil GW5.png', 'Bicicleta infantil GW', 10, 0),
(33, 3, 'FAIRY', 'Infantil', 800, 10, 'Infantil GW6.png', 'Bicicleta infantil GW', 10, 0),
(34, 3, 'FREERIDE', 'Infantil', 800, 10, 'Infantil GW7.png', 'Bicicleta infantil GW', 10, 0),
(40, 5, 'SUNDAY', 'Urbana', 1000, 10, 'Urbanas GW.png', 'Bicicleta urbana GW', 10, 0),
(41, 5, 'SACRAMENTO', 'Urbana', 1000, 10, 'Urbanas GW2.png', 'Bicicleta urbana GW', 10, 0),
(42, 5, 'FIXED ARO', 'Urbana', 1000, 10, 'Urbanas GW3.png', 'Bicicleta urbana GW', 10, 0),
(43, 5, 'SUMMER', 'Urbana', 1000, 10, 'Urbanas GW4.png', 'Bicicleta urbana GW', 10, 0);

CREATE TABLE venta (
    id_venta INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    fecha_venta DATE,
    direccion VARCHAR (200),
    metodo_pago VARCHAR (200),
    total DECIMAL (10,2),
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

INSERT INTO venta (id_venta, id_usuario, fecha_venta, direccion, metodo_pago, total)
VALUES
(1, 2, '2025-01-10', 'Cra 10 #20-30', 'Tarjeta  de credito', 1200.00),
(2, 3, '2025-01-12', 'Calle 45 #15-22', 'Nequi', 2500.00),
(3, 4, '2025-01-15', 'Av 5 #33-11', 'Efectivo', 1500.00),
(4, 5, '2025-01-18', 'Cra 7 #55-21', 'Tarjeta de credito', 3000.00),
(5, 2, '2025-01-20', 'Cra 10 #20-30', 'PSE', 2500.00);



CREATE TABLE detalle_venta (
    id_detalle_venta INT AUTO_INCREMENT PRIMARY KEY,
    id_producto INT,
    id_venta INT,
    cantidad INT,
    precio_unitario DECIMAL (10,2),
    FOREIGN KEY (id_producto) REFERENCES producto(id_producto),
    FOREIGN KEY (id_venta) REFERENCES venta(id_venta)
);

INSERT INTO detalle_venta (id_detalle_venta, id_producto, id_venta, cantidad, precio_unitario)
VALUES
(1, 1, 1, 1, 1200.00),
(2, 11, 2, 1, 2500.00),
(3, 3, 3, 1, 1500.00),
(4, 21, 4, 1, 2500.00),
(5, 23, 5, 1, 2500.00);

 SELECT * FROM rol;
 SELECT * FROM categoria;
 SELECT * FROM usuario;
 SELECT * FROM producto;
 SELECT * FROM venta;
 SELECT * FROM detalle_venta;