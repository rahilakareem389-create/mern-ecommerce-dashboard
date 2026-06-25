import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon: Icon, color }) => {
  // Brand color mapping – overwrite incoming color strings
  const colorMap = {
    'bg-blue-500': 'bg-brand-brown',
    'bg-green-500': 'bg-brand-brownLight',
    'bg-red-500': 'bg-brand-gold',
    'bg-purple-500': 'bg-brand-brownDark',
  };
  const actualColor = colorMap[color] || 'bg-brand-brown';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass rounded-xl p-6 shadow-md flex items-center gap-4"
    >
      <div className={`p-3 rounded-full ${actualColor} text-white`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </motion.div>
  );
};

export default StatsCard;