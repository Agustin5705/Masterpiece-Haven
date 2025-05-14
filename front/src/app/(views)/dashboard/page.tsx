import { prototypeUserData } from "../../helpers/prototypeUserData";

export default function Dashboard() {
  return (
    <main className="p-8 flex flex-col items-center text-snow">
      {/* Título */}
      <h1 className="text-4xl font-bold font-medieval mb-6">Dashboard</h1>

      {/* Sección de Datos del Usuario */}
      <section className="bg-oak/90 p-6 rounded-lg shadow-md w-[400px] mb-8">
        <h2 className="text-2xl font-bold font-medieval">User Info</h2>
        <p>
          <strong>Name:</strong> {prototypeUserData.name}
        </p>
        <p>
          <strong>Email:</strong> {prototypeUserData.email}
        </p>
        <p>
          <strong>Address:</strong> {prototypeUserData.address}
        </p>
        <p>
          <strong>Phone:</strong> {prototypeUserData.phone}
        </p>
      </section>

      {/* Sección de Pedidos */}
      <section className="bg-oak/90 p-6 rounded-lg shadow-md w-[400px]">
        <h2 className="text-2xl font-bold font-medieval">Order History</h2>
        {prototypeUserData.orders.length > 0 ? (
          <ul className="mt-4 space-y-4">
            {prototypeUserData.orders.map((order) => (
              <li key={order.id} className="border p-3 rounded-lg bg-oak/80">
                <p className="font-bold">{order.name}</p>
                <p>Price: ${order.price}</p>
                <p>Status: {order.status}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xl text-center mt-4">No orders found.</p>
        )}
      </section>
    </main>
  );
}
