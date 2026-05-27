import { useState } from "react";
import toast from "react-hot-toast";
import CakePortionList from "./CakePortionList";
import { Loading } from "./Loading";
import CreateCakePortionModal from "./CreateCakePortionModal";
import CakePortionSuccessModal from "./CakePortionSuccessModal";
import Pagination from "./Pagination";
import { useCakePortions } from "../hooks/catalogs/useCakePortions";
import type {
  CakePortion,
  CakePortionCreateRequest,
} from "../services/catalogs/cake-portion.types";

type Props = {
  search: string;
  setSearch: (value: string) => void;
};

const CakePortionListContainer = ({
  search,
  setSearch,
}: Props) => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const {
    data,
    loading,
    error,
    meta,
    page,
    remove,
    create,
    update,
    goToPrevPage,
    goToNextPage,
  } = useCakePortions(search, setSearch);

  const [createdCakePortion, setCreatedCakePortion] = useState<CakePortion | null>(null);

  const handleCreate = async (
    data: CakePortionCreateRequest,
  ): Promise<CakePortion> => {
    return await create(data);
  };

  return (
    <div>
      {loading && <Loading />}

      <CakePortionList
        cakePortions={data}
        loading={loading}
        onDelete={async (id) => {
          await remove(id);
          toast.success("Porción de pastel eliminada");
        }}
        updateFunction={update}
        error={error}
        showActions={true}
        title="Porciones de Pastel"
        showCreateButton={true}
        onCreateButtonClick={() => setIsCreateOpen(true)}
      />

      {meta && (
        <Pagination
          meta={meta}
          page={page}
          onPrev={goToPrevPage}
          onNext={goToNextPage}
        />
      )}

      {/* CREATE */}
      <CreateCakePortionModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreate}
        onSuccess={(cakePortion) => {
          setCreatedCakePortion(cakePortion);
          setIsCreateOpen(false);
        }}
      />

      {/* SUCCESS CREATE */}
      <CakePortionSuccessModal
        isOpen={!!createdCakePortion}
        cakePortion={createdCakePortion}
        onClose={() => setCreatedCakePortion(null)}
        onCreateAnother={() => {
          setCreatedCakePortion(null);
          setIsCreateOpen(true);
        }}
      />
    </div>
  );
};

export default CakePortionListContainer;
