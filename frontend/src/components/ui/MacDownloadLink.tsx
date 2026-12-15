import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { macDownloadUrl } from '../../config/macDownload';

export default function MacDownloadLink({
  className,
  children,
  icon,
}: {
  className: string;
  children?: ReactNode;
  icon?: ReactNode;
}) {
  const url = macDownloadUrl();
  return url ? (
    <a href={url} download className={className}>
      {icon}
      Download for Mac
      {children}
    </a>
  ) : (
    <Link to="/early-access" className={className}>
      {icon}
      Get Early Access
      {children}
    </Link>
  );
}
