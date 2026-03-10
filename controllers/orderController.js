const Order = require("../models/Order");

// Criar pedido
exports.createOrder = async (req, res) => {
  try {
    const data = req.body;

    const mappedOrder = {
      orderId: data.numeroPedido.split("-")[0],
      value: data.valorTotal,
      creationDate: new Date(data.dataCriacao),
      items: data.items.map(item => ({
        productId: Number(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem
      }))
    };

    const order = new Order(mappedOrder);

    await order.save();

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Buscar pedido
exports.getOrder = async (req, res) => {
  try {

    const order = await Order.findOne({
      orderId: req.params.id
    });

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar pedidos
exports.listOrders = async (req, res) => {
  try {

    const orders = await Order.find();

    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Atualizar pedido
exports.updateOrder = async (req, res) => {
  try {

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      req.body,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deletar pedido
exports.deleteOrder = async (req, res) => {
  try {

    const order = await Order.findOneAndDelete({
      orderId: req.params.id
    });

    if (!order) {
      return res.status(404).json({ message: "Pedido não encontrado" });
    }

    res.json({ message: "Pedido deletado com sucesso" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};