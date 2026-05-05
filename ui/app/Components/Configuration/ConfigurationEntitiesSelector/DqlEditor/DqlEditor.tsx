import React from 'react';
import EditorAndTable from './EditorAndTable';

const DqlEditor: React.FC<{ isReadConfig: boolean }> = ({ isReadConfig }) => {
  return <EditorAndTable isReadConfig={isReadConfig} />;
};

export default DqlEditor;
