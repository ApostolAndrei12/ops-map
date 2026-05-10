import { MemoryRouter } from 'react-router-dom';
import { OpsMap } from "./ops-map.js";
    
export const OpsMapBasic = () => {
  return (
    <MemoryRouter>
      <OpsMap />
    </MemoryRouter>
  );
}