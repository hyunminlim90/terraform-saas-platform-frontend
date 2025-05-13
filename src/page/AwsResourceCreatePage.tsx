import React, { useState } from 'react';
import { toast } from 'react-toastify';
import '../css/aws-resource-create-page.css';

import { ToastContext } from '../context/ToastContext';

const AwsResourceCreatePage: React.FC = () => {

    const {
        toastOptions
    } = React.useContext(ToastContext);

  const [selectedAccount, setSelectedAccount] = useState<string>('----선택하세요----');
  const [selectedRegion, setSelectedRegion] = useState<string>('');
  const [resourceType, setResourceType] = useState<string>('vpc');
  const [formDataList, setFormDataList] = useState<any[]>([]);

  const accounts = ['----선택하세요----', 'dev', 'prod'];
  const regions = selectedAccount !== '----선택하세요----' ? ['us-east-1', 'ap-northeast-2'] : [];

  const resourceLimits: { [key: string]: number } = {
    vpc: 10,
    ec2: 10,
    rds: 5,
    s3: 3,
    lambda: 10,
  };

  const handleInputChange = (index: number, key: string, value: string) => {
    setFormDataList((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [key]: value };
      return updated;
    });
  };

  const handleAddForm = () => {
    const limit = resourceLimits[resourceType] || 5;
    if (formDataList.length >= limit) {
      toast.error(`${resourceType.toUpperCase()}는 최대 ${limit}개까지 생성할 수 있어요.`);
      return;
    }
    setFormDataList((prev) => [...prev, {}]);
  };

  const handleDeleteForm = (index: number) => {
    const updatedList = formDataList.filter((_, i) => i !== index);
    setFormDataList(updatedList);
  };

  const handleCreate = () => {



    console.log(`생성할 리소스 타입: ${resourceType}`);
    console.log(`선택된 계정: ${selectedAccount}`);
    console.log(`선택된 리전: ${selectedRegion}`);
    console.log(`입력된 데이터:`);

    formDataList.forEach((data, index) => {
        console.log(`리소스 #${index + 1}:`, data);
    });

    alert(`${resourceType.toUpperCase()} ${formDataList.length}개 생성 완료!\n(console 확인)`);

    setFormDataList([]); // 폼 초기화










    console.log(`Creating ${resourceType} in ${selectedAccount} / ${selectedRegion}:`, formDataList);
    alert(`${resourceType.toUpperCase()} ${formDataList.length}개 생성 완료!\n(console 확인)`);
    setFormDataList([]);
  };

  const renderForm = (data: any, index: number) => {
    switch (resourceType) {
      case 'vpc':
        return (
          <>
            <div>
              <label>VPC 이름</label>
              <input type="text" value={data.name || ''} onChange={(e) => handleInputChange(index, 'name', e.target.value)} />
            </div>
            <div>
              <label>CIDR 블록</label>
              <input type="text" value={data.cidr || ''} onChange={(e) => handleInputChange(index, 'cidr', e.target.value)} />
            </div>
          </>
        );
      case 'ec2':
        return (
          <>
            <div>
              <label>인스턴스 이름</label>
              <input type="text" value={data.name || ''} onChange={(e) => handleInputChange(index, 'name', e.target.value)} />
            </div>
            <div>
              <label>타입</label>
              <input type="text" value={data.type || ''} onChange={(e) => handleInputChange(index, 'type', e.target.value)} />
            </div>
            <div>
              <label>서브넷 ID</label>
              <input type="text" value={data.subnetId || ''} onChange={(e) => handleInputChange(index, 'subnetId', e.target.value)} />
            </div>
          </>
        );
      case 's3':
        return (
          <>
            <div>
              <label>버킷 이름</label>
              <input type="text" value={data.name || ''} onChange={(e) => handleInputChange(index, 'name', e.target.value)} />
            </div>
            <div>
              <label>리전</label>
              <input type="text" value={data.region || ''} onChange={(e) => handleInputChange(index, 'region', e.target.value)} />
            </div>
          </>
        );
      default:
        return <p>폼 준비 중...</p>;
    }
  };

  // console.log("AwsResourceCreatePage 렌더링됨");
  return (
    <div className="aws-resource-create-page-container">
      <div className="aws-sidebar">
        <h3>AWS 리소스 생성</h3>

        <div className="aws-dropdown-group">
          <label>계정 선택</label>
          <select value={selectedAccount} onChange={(e) => {
            setSelectedAccount(e.target.value);
            setSelectedRegion('');
            setFormDataList([]);
          }}>
            {accounts.map(acc => (
              <option key={acc} value={acc}>{acc}</option>
            ))}
          </select>
        </div>

        <div className="aws-dropdown-group">
          <label>리전 선택</label>
          <select
            value={selectedRegion}
            onChange={(e) => {
              setSelectedRegion(e.target.value);
              setFormDataList([]);
            }}
            disabled={selectedAccount === '----선택하세요----'}
          >
            <option value="">----선택하세요----</option>
            {regions.map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
        </div>

        {selectedRegion && (
          <>
            <div className="aws-dropdown-group">
              <label>리소스 종류</label>
              <select
                value={resourceType}
                onChange={(e) => {
                  setResourceType(e.target.value);
                  setFormDataList([]);
                }}
              >
                <option value="vpc">VPC</option>
                <option value="ec2">EC2</option>
                <option value="rds">RDS</option>
                <option value="s3">S3</option>
                <option value="lambda">Lambda</option>
              </select>
            </div>

            <div className="aws-resource-actions">
              <button type="button" onClick={handleAddForm} className="resource-add-btn">+ 리소스 추가</button>
              {formDataList.length > 0 && (
                <button
                  type="button"
                  onClick={handleCreate}
                  className="resource-create-btn"
                >
                  생성하기
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <div className="aws-detail-panel">
        <h3>{resourceType.toUpperCase()} 생성</h3>

        {selectedAccount !== '----선택하세요----' && selectedRegion ? (
          <div className="aws-detail-card-group">
            <div className="aws-detail-form-container">
              {formDataList.map((data, index) => (


                <div key={index} className="aws-detail-form-section">
                <div className="aws-detail-card">
                <h4>{resourceType.toUpperCase()} #{index + 1}</h4>
                {renderForm(data, index)}
                <button type="button" onClick={() => handleDeleteForm(index)} className="resource-delete-btn">
                    삭제
                </button>
                </div>
                </div>




              ))}
            </div>
          </div>
        ) : (
          <p className="aws-info-message">먼저 계정과 리전을 선택해주세요.</p>
        )}
      </div>
    </div>
  );
};

export default AwsResourceCreatePage;
