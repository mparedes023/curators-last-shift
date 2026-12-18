'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

import styles from '../../editNote.module.css';

export default function EditNotebookPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id;

    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');
    const [content, setContent] = useState('');

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [loadError, setLoadError] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const [authChecking, setAuthChecking] = useState(true);
    const [authError, setAuthError] = useState('');

    useEffect(() => {
        const checkAuthentication = async () => {
            try {
                const response = await fetch('/api/auth/me', {
                    method: 'GET',
                    credentials: 'include'
                });

                if (response.status === 401) {
                    router.replace('/login');
                    return;
                }

                if (!response.ok) {
                    setAuthError('Unable to verify your login.');
                    setAuthChecking(false);
                    return;
                }

                setAuthChecking(false);

            } catch (error) {
                setAuthError('Unable to check authentication.');
                setAuthChecking(false);
            }
        };

        checkAuthentication();
    }, [router]);

    useEffect(() => {
        if (authChecking || authError) return;
        const fetchEntry = async () => {
            setLoading(true);
            setLoadError('');

            try {
                const response = await fetch(`/api/notebook/${id}`, { credentials: 'include' });

                if (response.status === 401) {
                    router.replace('/login');
                    return;
                }

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.error?.message || 'Failed to load notebook entry.'
                    );
                }

                setTitle(data.title);
                setLocation(data.location);
                setContent(data.content);

            } catch (err) {
                setLoadError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchEntry();
    }, [id, authChecking, authError, router]);

    const submit = async (event) => {
        event.preventDefault();
        setError('');
        setFieldErrors({});
        setSaving(true);

        try {
            const response = await fetch(`/api/notebook/${id}`, {
                method: 'PUT',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title,
                    location,
                    content,
                }),
            });
            const data = await response.json();

            if (response.status === 401) {
                router.replace('/login');
                return;
            }

            if (!response.ok) {
                const errors = {};

                // Store individual validation errors
                if (Array.isArray(data.error?.details)) {
                    data.error.details.forEach((detail) => {
                        errors[detail.field] = detail.message;
                    });
                }

                setFieldErrors(errors);

                setError(
                    typeof data.error === 'string'
                        ? data.error
                        : data.error?.message || 'Failed to update notebook entry.'
                );

                return;
            }

            router.push('/notebook');


        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (authChecking) {
    return (
        <div className={styles.backgroundNotebook}>
            <div className={styles.notebookPage}>
                <p className={styles.authMessage}>
                    Checking investigator credentials...
                </p>
            </div>
        </div>
    );
    }

    if (authError) {
        return <p className="auth-error">{authError}</p>;
    }

    if (loading) {
        return (        
        <div className={styles.backgroundNotebook}>
            <div className={styles.notebookPage}>
                <p className={styles.authMessage}>
                    Loading Case Files...
                </p>
            </div>
        </div>);
    }

    if (loadError) {
        return <p className={styles.notebookFieldError}>{loadError}</p>;
    }

    return (
        <div className={styles.backgroundNotebook}>
        <div className={styles.notebookPage}>
            <div className={styles.leftPage}>

                <form
                    id="editNotebookForm"
                    onSubmit={submit}
                    noValidate
                >


                    <div className={styles.titleLocationContainer}>

                        <div>

                            <textarea
                                className={styles.editTitle}
                                id="title"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                required
                            />

                            {fieldErrors.title && (
                                <p className={styles.notebookFieldError}>
                                    {fieldErrors.title}
                                </p>
                            )}

                            <div className={styles.titleLocation}>
                                <h2 className={styles.title}>Location</h2>

                                <div className={styles.locationOptions}>
                                    <label>
                                        <input
                                            type="radio"
                                            name="location"
                                            value="Gallery 107"
                                            checked={location === 'Gallery 107'}
                                            onChange={(event) => setLocation(event.target.value)}
                                            required
                                        />
                                        Gallery 107
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="location"
                                            value="Gallery 143"
                                            checked={location === 'Gallery 143'}
                                            onChange={(event) => setLocation(event.target.value)}
                                        />
                                        Gallery 143
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="location"
                                            value="Gallery 206"
                                            checked={location === 'Gallery 206'}
                                            onChange={(event) => setLocation(event.target.value)}
                                        />
                                        Gallery 206
                                    </label>

                                    <label>
                                        <input
                                            type="radio"
                                            name="location"
                                            value="Gallery 272"
                                            checked={location === 'Gallery 272'}
                                            onChange={(event) => setLocation(event.target.value)}
                                        />
                                        Gallery 272
                                    </label>
                                </div>

                                {fieldErrors.location && (
                                    <p className={styles.notebookFieldError}>
                                        {fieldErrors.location}
                                    </p>
                                )}

                            </div>
                        </div>
                    </div>

                    <div className={styles.museumLogo}></div>
                </form>

            </div>


            <div className={styles.pageLine}></div>
            <div className={styles.rightPage}>


                <div className={styles.textSpace}>
                    <h1 className={styles.entryTitle}>Notebook</h1>

                    <textarea
                        rows="13"
                        cols="60"
                        id="content"
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        form="editNotebookForm"
                        required
                    />

                    {fieldErrors.content && (
                        <p className={styles.notebookFieldError}>
                            {fieldErrors.content}
                        </p>
                    )}

                    {error && (
                        <p className={styles.notebookFieldError}>
                            {error}
                        </p>
                    )}


                    <button
                        className={styles.submitButton}
                        type="submit"
                        form="editNotebookForm"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </div>
            </div>
        </div>
        </div>
    );
}