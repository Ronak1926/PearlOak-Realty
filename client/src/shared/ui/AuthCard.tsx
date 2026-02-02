import React from "react";

type Props = {
  title: string;
  children: React.ReactNode;
  subtitle?: React.ReactNode;
};

const AuthCard: React.FC<Props> = ({ title, subtitle, children }) => {
  return (
    <div className="p-6 md:max-w-md mx-auto bg-pearl-card border border-pearl-border shadow-pearl rounded-xl mt-10 text-pearl-text">
      <h1 className="text-3xl text-center font-bold mb-2 text-pearl-text font-display">
        {title}
      </h1>
      {subtitle ? (
        <div className="text-center text-sm text-pearl-subtle mb-6">
          {subtitle}
        </div>
      ) : (
        <div className="mb-6" />
      )}
      {children}
    </div>
  );
};

export default AuthCard;
