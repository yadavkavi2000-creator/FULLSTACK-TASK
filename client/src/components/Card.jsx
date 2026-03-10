export default function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-xl shadow-2xl shadow-indigo-100/50 border border-indigo-50 p-5 sm:p-8 ${className}`}>
      {children}
    </div>
  );
}

