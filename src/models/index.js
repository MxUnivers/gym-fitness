// Registre central des MODELS — garantit que chaque entité du site a son modèle.
module.exports = {
  Gym: require('./Gym'),
  Sport: require('./Sport'),
  Coach: require('./Coach'),
  Product: require('./Product'),
  Event: require('./Event'),
  Reservation: require('./Reservation'),
  Order: require('./Order'),
  Client: require('./Client'),
  Member: require('./Member'),
  Subscription: require('./Subscription'),
  Course: require('./Course'),
  Payment: require('./Payment'),
  Message: require('./Message'),
  Account: require('./Account'),
};
