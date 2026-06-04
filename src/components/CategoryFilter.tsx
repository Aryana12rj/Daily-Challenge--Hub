import { motion } from 'framer-motion';
import { Category } from '../types/challenge';
import { categoryColors, categoryLabels } from '../data/challenges';

interface CategoryFilterProps {
  selectedCategory: Category | 'all';
  onSelect: (category: Category | 'all') => void;
}

export const CategoryFilter = ({ selectedCategory, onSelect }: CategoryFilterProps) => {
  const categories: (Category | 'all')[] = ['all', 'kids', 'students', 'adults', 'professionals'];
  
  const getButtonStyle = (cat: Category | 'all') => {
    if (cat === 'all') {
      return selectedCategory === 'all' 
        ? 'bg-slate-800 text-white' 
        : 'bg-white text-slate-600 hover:bg-slate-100';
    }
    const colors = categoryColors[cat];
    return selectedCategory === cat 
      ? `${colors.accent} text-white` 
      : `${colors.bg} ${colors.text} hover:opacity-80`;
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-wrap justify-center gap-2 mb-8"
    >
      {categories.map((cat) => (
        <motion.button
          key={cat}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(cat)}
          className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all border border-transparent ${getButtonStyle(cat)}`}
        >
          {cat === 'all' ? '🌟 All' : categoryLabels[cat]}
        </motion.button>
      ))}
    </motion.div>
  );
};