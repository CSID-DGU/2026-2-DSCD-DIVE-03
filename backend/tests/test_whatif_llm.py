from types import SimpleNamespace
from unittest.mock import Mock

import pytest

from app.services import whatif_llm_service


@pytest.mark.parametrize(
    ('analysis_type', 'heading'),
    [('overall', '[조건 영향]'), ('space', '[종합 해석]')],
)
@pytest.mark.parametrize('model_override', [None, 'gpt-4o'])
def test_whatif_explanation_uses_model_compatible_options(monkeypatch, analysis_type, heading, model_override):
    monkeypatch.setenv('OPENAI_API_KEY', 'offline-fake-key')
    monkeypatch.delenv('POPCAST_WHATIF_LLM_MODEL', raising=False)
    if model_override:
        monkeypatch.setenv('POPCAST_WHATIF_LLM_MODEL', model_override)

    create = Mock(return_value=SimpleNamespace(output_text=f'{heading} 테스트 설명입니다.'))
    client = SimpleNamespace(responses=SimpleNamespace(create=create))
    monkeypatch.setattr(whatif_llm_service, 'OpenAI', Mock(return_value=client))

    assert whatif_llm_service.generate_whatif_explanation({}, analysis_type).startswith(heading)
    options = create.call_args.kwargs
    assert options['model'] == (model_override or 'gpt-6-luna')
    assert options['temperature'] == 0.2
    assert options['max_output_tokens'] == 1100
    assert heading in options['input']
    if model_override:
        assert 'reasoning' not in options
    else:
        assert options['reasoning'] == {'effort': 'none'}
