import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { APP_CONFIG } from '../../utils/constants';

const Header = () => {
  const location = useLocation();

  // 根據當前路由決定導航項目
  const getNavItems = () => {
    if (location.pathname === '/') {
      return [
        { label: '關於我們', href: '#' },
        { label: '行程探索', href: '#' },
        { label: '聯絡我們', href: '#' }
      ];
    } else {
      return [
        { label: 'Explore', href: '#' },
        { label: 'Create', href: '#' },
        { label: 'Trips', href: '#' },
        { label: 'Inbox', href: '#' }
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <header className="w-full p-6 flex justify-between items-center bg-gray-900 bg-opacity-50">
      {/* Logo */}
      <div className="text-3xl font-bold tracking-widest">
        <span className="text-cyan-400">未旅</span>
        <span className="text-base font-light tracking-wider">TRAVEL WAY</span>
      </div>

      {/* Navigation */}
      <nav>
        {navItems.map((item, index) => (
          <Link
            key={index}
            to={item.href}
            className="mx-3 hover:text-cyan-400 transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
