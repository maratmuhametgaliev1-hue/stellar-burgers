import { AppHeaderUI } from '@ui';

import { selectUser } from '../../services/slices/userSlice';
import { useAppSelector } from '../../services/store';

export const AppHeader = (): React.JSX.Element => {
  const user = useAppSelector(selectUser);
  return <AppHeaderUI userName={user?.name} />;
};
