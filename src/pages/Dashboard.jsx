import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

import DashProfile from '../components/DashProfile';
import DashboardComp from '../components/DashboardComp';
import CreateLogo from './CreateLogo';
import LoadingSpinner from '../components/LoadingSpinner';
import UserApproval from '../components/UserApproval';
import DashFaqs from '../components/DashFaqs';




export default function Dashboard() {
  const location = useLocation();
  const { currentUser } = useSelector((state) => state.user);
  const [tab, setTab] = useState('');
  const [postId, setPostId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');
    const postIdFromUrl = urlParams.get('postId');
    const categoryIdFromUrl = urlParams.get('categoryId');

    if (tabFromUrl) setTab(tabFromUrl);
    if (postIdFromUrl) setPostId(postIdFromUrl);
    if (categoryIdFromUrl) setCategoryId(categoryIdFromUrl);

    setTimeout(() => setIsLoading(false), 500);
  }, [location.search]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <LoadingSpinner size="lg" color="primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white dark:bg-gray-900">
      

      <div className="flex-1 p-4 bg-white dark:bg-gray-900">
        {tab === 'profile'        && <DashProfile />}
        {tab === 'dash'           && <DashboardComp />}
        {tab === 'createlogo'     && <CreateLogo />}
        {tab === 'userapproval'   && <UserApproval />}
        {tab === 'faqs'           && <DashFaqs />}
       
      </div>
    </div>
  );
}