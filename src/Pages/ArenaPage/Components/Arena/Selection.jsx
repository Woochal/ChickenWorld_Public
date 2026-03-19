import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useTheme } from 'styled-components';
import SDiv from '../../../../components/common/SDiv';
import { chickenListRecoil, gameTypeRecoil } from '../../../../Atom/ArenaAtom';
import { useRecoilValue } from 'recoil';
import gsap from 'gsap';
import KillImg from '../../../../assets/images/chicken_dislike_clicked.png';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';
import { addArenaWinnerAPI } from '@/api/arena';
import { useNavigate } from 'react-router-dom';

const initialDelay = 4;

const Selection = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const chickenList = useRecoilValue(chickenListRecoil);
  const gameType = useRecoilValue(gameTypeRecoil);
  const copyChickenList = [...chickenList];
  const [randomChickenList, setRandomChickenList] = useState(
    copyChickenList.sort(() => Math.random() - 0.5)
  );
  const [leftChicken, setLeftChicken] = useState({});
  const [rightChicken, setRightChicken] = useState({});
  const [winner, setWinner] = useState({});
  const [round, setRound] = useState(1);
  const [leftWinCount, setLeftWinCount] = useState(0);
  const [rightWinCount, setRightWinCount] = useState(0);
  const [blockClickEvent, setBlockClickEvent] = useState(false);

  console.log(randomChickenList);

  useEffect(() => {
    if (randomChickenList.length > chickenList.length - 1) {
      setLeftChicken(randomChickenList[0]);
      setRightChicken(randomChickenList[1]);
      randomChickenList.splice(0, 2);
    }
  }, [randomChickenList]);

  useGSAP(() => {
    initialAnimation();
  }, []);

  const initialAnimation = () => {
    // 텍스트 초기 설정
    const chars = new SplitType('#ArenaRoundText', { types: 'lines, words, chars' }).chars;
    gsap.set(chars, { autoAlpha: 0, y: 100 });
    gsap.set('#ArenaRoundText .line', { width: '100%', textAlign: 'center' });
    gsap.set('#ArenaRoundNumber', { autoAlpha: 0, y: 100 });

    // 캐릭터 초기 애니메이션
    gsap.fromTo(
      `#LeftCharacterContainer`,
      {
        x: '-60vw',
      },
      {
        x: 0,
        duration: 0.5,
        delay: initialDelay,
        ease: 'power1.out',
      }
    );
    gsap.fromTo(
      `#RightCharacterContainer`,
      {
        x: '60vw',
      },
      {
        x: 0,
        duration: 0.5,
        delay: initialDelay,
        ease: 'power1.out',
      }
    );

    // 버튼 초기 애니메이션
    gsap.fromTo(
      `#ArenaLeftButton`,
      {
        scale: 0.5,
        opacity: 0,
      },
      {
        scale: 1.05,
        opacity: 1,
        duration: 0.3,
        delay: initialDelay + 0.5,
        ease: 'power1.out',
        onComplete: () => {
          gsap.to(`#ArenaLeftButton`, {
            scale: 1,
            duration: 0.1,
            ease: 'power1.out',
          });
        },
      }
    );
    gsap.fromTo(
      `#ArenaRightButton`,
      {
        scale: 0.5,
        opacity: 0,
      },
      {
        scale: 1.05,
        opacity: 1,
        duration: 0.3,
        delay: initialDelay + 0.7,
        ease: 'power1.out',
        onComplete: () => {
          gsap.to(`#ArenaRightButton`, {
            scale: 1,
            duration: 0.1,
            ease: 'power1.out',
            onComplete: () => {
              // 텍스트 초기 애니메이션
              gsap.to(chars, {
                y: -3,
                autoAlpha: 1,
                stagger: {
                  each: 0.04,
                  onComplete: function () {
                    gsap.to(this.targets()[0], {
                      y: 0,
                      duration: 0.2,
                    });
                  },
                },
                duration: 0.4,
                ease: 'circ.out',
                onStart: () => {
                  gsap.to('#ArenaRoundNumber', {
                    autoAlpha: 1,
                    y: -3,
                    duration: 0.2,
                    delay: 0.35,
                    stagger: {
                      each: 0.04,
                      onComplete: function () {
                        gsap.to(this.targets()[0], {
                          y: 0,
                          duration: 0.2,
                        });
                      },
                    },
                    ease: 'circ.out',
                  });
                },
              });
            },
          });
        },
      }
    );
  };

  const handleClick = async (position) => {
    setBlockClickEvent(true);
    if (randomChickenList.length === 0) {
      if (position === 'left') {
        const response = await addArenaWinnerAPI(leftChicken, gameType.year, gameType.type);
        console.log(response);
        setTimeout(() => {
          navigate('/arena');
        }, 4000);
      } else {
        const response = await addArenaWinnerAPI(rightChicken, gameType.year, gameType.type);
        console.log(response);
        setTimeout(() => {
          navigate('/arena');
        }, 4000);
      }
    }
    attackAnimation(position);
  };

  const attackAnimation = (position) => {
    if (position === 'left') {
      gsap.set(`#LeftCharacterContainer`, {
        zIndex: 10,
      });
      gsap.set(`#RightCharacterContainer`, {
        zIndex: 9,
      });
      gsap.fromTo(
        `#LeftCharacterContainer`,
        {
          x: 0,
        },
        {
          x: '40vw',
          duration: 0.5,
          ease: 'power1.inOut',
          onComplete: () => {
            gsap.to(`#ArenaChickenLeft`, {
              rotate: -30,
              duration: 0.2,
              ease: 'power1.inOut',
              onComplete: () => {
                gsap.to(`#ArenaChickenLeft`, {
                  rotate: 10,
                  duration: 0.1,
                  ease: 'power1.inOut',
                  onComplete: () => {
                    gsap.to(`#ArenaChickenLeft`, {
                      rotate: 0,
                      duration: 0.1,
                      ease: 'power1.inOut',
                    });
                  },
                });
              },
            });
            gsap.to(`#ArenaArmLeft`, {
              x: '10%',
              y: '-120%',
              rotate: -110,
              duration: 0.2,
              ease: 'power1.inOut',
              onComplete: () => {
                gsap.to(`#ArenaArmLeft`, {
                  x: '-10%',
                  y: '20%',
                  rotate: 30,
                  duration: 0.1,
                  ease: 'power1.inOut',
                  onComplete: () => {
                    gsap.to(`#ArenaArmLeft`, {
                      x: 0,
                      y: 0,
                      rotate: 0,
                      duration: 0.1,
                      ease: 'power1.inOut',
                    });
                  },
                });
              },
            });
            gsap.to(`#ArenaWeaponLeft`, {
              x: '10%',
              y: '-40%',
              rotate: -10,
              duration: 0.2,
              ease: 'power1.inOut',
              onComplete: () => {
                gsap.to(`#ArenaWeaponLeft`, {
                  x: '30%',
                  y: '15%',
                  rotate: 70,
                  duration: 0.1,
                  ease: 'power1.inOut',
                  onStart: () => {
                    defenseAnimation('right');
                  },
                  onComplete: () => {
                    gsap.to(`#ArenaWeaponLeft`, {
                      x: '20%',
                      y: '5%',
                      rotate: 50,
                      duration: 0.1,
                      ease: 'power1.inOut',
                      onComplete: () => {
                        gsap.to(`#LeftCharacterContainer`, {
                          x: 0,
                          scale: Math.min(1.0 + 0.1 * leftWinCount, 2.0),
                          bottom: Math.min(5 + 1.2 * leftWinCount, 20) + '%',
                          duration: 0.2,
                          delay: 0.2,
                          ease: 'power1.inOut',
                        });
                        gsap.to(`#ArenaWeaponLeft`, {
                          x: 0,
                          y: 0,
                          duration: 0.2,
                          delay: 0.2,
                          ease: 'power1.inOut',
                        });
                      },
                    });
                  },
                });
              },
            });
          },
        }
      );
    } else {
      gsap.set(`#LeftCharacterContainer`, {
        zIndex: 9,
      });
      gsap.set(`#RightCharacterContainer`, {
        zIndex: 10,
      });
      gsap.fromTo(
        `#RightCharacterContainer`,
        {
          x: 0,
        },
        {
          x: '-40vw',
          duration: 0.5,
          ease: 'power1.inOut',
          onComplete: () => {
            gsap.to(`#ArenaChickenRight`, {
              rotate: 30,
              duration: 0.2,
              ease: 'power1.inOut',
              onComplete: () => {
                gsap.to(`#ArenaChickenRight`, {
                  rotate: -10,
                  duration: 0.1,
                  ease: 'power1.inOut',
                  onComplete: () => {
                    gsap.to(`#ArenaChickenRight`, {
                      rotate: 0,
                      duration: 0.1,
                      ease: 'power1.inOut',
                    });
                  },
                });
              },
            });
            gsap.to(`#ArenaArmRight`, {
              x: '10%',
              y: '-120%',
              rotate: 110,
              duration: 0.2,
              ease: 'power1.inOut',
              onComplete: () => {
                gsap.to(`#ArenaArmRight`, {
                  x: '10%',
                  y: '20%',
                  rotate: -30,
                  duration: 0.1,
                  ease: 'power1.inOut',
                  onComplete: () => {
                    gsap.to(`#ArenaArmRight`, {
                      x: 0,
                      y: 0,
                      rotate: 0,
                      duration: 0.1,
                      ease: 'power1.inOut',
                    });
                  },
                });
              },
            });
            gsap.to(`#ArenaWeaponRight`, {
              x: '70%',
              y: '-90%',
              rotate: 200,
              duration: 0.2,
              ease: 'power1.inOut',
              onComplete: () => {
                gsap.to(`#ArenaWeaponRight`, {
                  x: '-40%',
                  y: '10%',
                  rotate: 100,
                  duration: 0.1,
                  ease: 'power1.inOut',
                  onStart: () => {
                    defenseAnimation('left');
                  },
                  onComplete: () => {
                    gsap.to(`#ArenaWeaponRight`, {
                      x: '-20%',
                      y: '0%',
                      rotate: 120,
                      duration: 0.1,
                      ease: 'power1.inOut',
                      onComplete: () => {
                        gsap.to(`#RightCharacterContainer`, {
                          x: 0,
                          scale: Math.min(1.0 + 0.1 * rightWinCount, 2.0),
                          bottom: Math.min(5 + 1.2 * rightWinCount, 20) + '%',
                          duration: 0.2,
                          delay: 0.2,
                          ease: 'power1.inOut',
                        });
                        gsap.to(`#ArenaWeaponRight`, {
                          x: 0,
                          y: 0,
                          transform: 'rotate(-45deg) scaleX(-1)',
                          duration: 0.2,
                          delay: 0.2,
                          ease: 'power1.inOut',
                        });
                      },
                    });
                  },
                });
              },
            });
          },
        }
      );
    }
  };

  const defenseAnimation = (position) => {
    if (position === 'left') {
      gsap.to(`#LeftCharacterContainer`, {
        scaleY: 0.3,
        y: 50,
        duration: 0.05,
        delay: 0.05,
        ease: 'power1.inOut',
        onComplete: () => {
          gsap.to(`#LeftCharacterContainer`, {
            scale: 1,
            y: 0,
            bottom: '5%',
            ease: 'power1.inOut',
            onComplete: () => {
              outAnimation(position);
            },
          });
        },
      });
    } else {
      gsap.to(`#RightCharacterContainer`, {
        scaleY: 0.3,
        y: 50,
        duration: 0.05,
        delay: 0.05,
        ease: 'power1.inOut',
        onComplete: () => {
          gsap.to(`#RightCharacterContainer`, {
            scale: 1,
            y: 0,
            bottom: '5%',
            ease: 'power1.inOut',
            onComplete: () => {
              outAnimation(position);
            },
          });
        },
      });
    }
  };

  const outAnimation = (position) => {
    if (position === 'left') {
      gsap.fromTo(
        `#LeftCharacterContainer`,
        {
          x: 0,
        },
        {
          x: '-60vw',
          duration: 0.5,
          ease: 'power1.inOut',
          onStart: () => {
            buttonOutAnimation(position);
            setLeftWinCount(0);
          },
          onComplete: () => {
            if (randomChickenList.length > 0) {
              inAnimation(position);
            } else {
              winnerAnimation('right');
            }
            setRightWinCount(rightWinCount + 1);
          },
        }
      );
    } else {
      gsap.fromTo(
        `#RightCharacterContainer`,
        {
          x: 0,
        },
        {
          x: '60vw',
          duration: 0.5,
          ease: 'power1.inOut',
          onStart: () => {
            buttonOutAnimation(position);
            setRightWinCount(0);
          },
          onComplete: () => {
            if (randomChickenList.length > 0) {
              inAnimation(position);
            } else {
              winnerAnimation('left');
            }
            setLeftWinCount(leftWinCount + 1);
          },
        }
      );
    }
  };

  const inAnimation = (position) => {
    if (position === 'left') {
      gsap.fromTo(
        `#LeftCharacterContainer`,
        {
          x: '-30vw',
        },
        {
          x: 0,
          duration: 0.5,
          ease: 'power1.out',
          onStart: () => {
            updateData(position);
            buttonInAnimation(position);
          },
          onComplete: () => {
            setBlockClickEvent(false);
          },
        }
      );
    } else {
      gsap.fromTo(
        `#RightCharacterContainer`,
        {
          x: '30vw',
        },
        {
          x: 0,
          duration: 0.5,
          ease: 'power1.out',
          onStart: () => {
            updateData(position);
            buttonInAnimation(position);
          },
          onComplete: () => {
            setBlockClickEvent(false);
          },
        }
      );
    }
  };

  const updateData = (position) => {
    if (randomChickenList.length > 0) {
      if (position === 'left') {
        setLeftChicken(randomChickenList[0]);
      } else {
        setRightChicken(randomChickenList[0]);
      }
      if (round < chickenList.length) {
        roundUpAnimation();
      }
    }
    if (randomChickenList.length > 0) {
      randomChickenList.splice(0, 1);
    }
  };

  const buttonOutAnimation = (position) => {
    if (position === 'left') {
      gsap.to(`#ArenaLeftButton`, {
        y: 500,
        duration: 0.3,
        ease: 'power1.inOut',
        // onComplete: () => {
        //   gsap.to(`#ArenaLeftButton`, {
        //     opacity: 0,
        //     duration: 0.01,
        //     ease: "power1.inOut",
        //     onComplete: () => {
        //       gsap.to(`#ArenaLeftButton`, {
        //         y: -500,
        //         duration: 0.01,
        //         ease: "power1.inOut",
        //       });
        //     }
        //   });
        // }
      });
    } else {
      gsap.to(`#ArenaRightButton`, {
        y: 500,
        duration: 0.3,
        ease: 'power1.inOut',
        // onComplete: () => {
        //   gsap.to(`#ArenaRightButton`, {
        //     opacity: 0,
        //     duration: 0.01,
        //     ease: "power1.inOut",
        //     onComplete: () => {
        //       gsap.to(`#ArenaRightButton`, {
        //         y: -500,
        //         duration: 0.01,
        //         ease: "power1.inOut",
        //       });
        //     }
        //   });
        // }
      });
    }
  };

  const buttonInAnimation = (position) => {
    if (position === 'left') {
      gsap.to(`#ArenaLeftButton`, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power1.inOut',
      });
    } else {
      gsap.to(`#ArenaRightButton`, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power1.inOut',
      });
    }
  };

  const roundUpAnimation = () => {
    gsap.fromTo(
      '#ArenaRoundNumber',
      { y: 0, text: round },
      {
        y: 50,
        text: round,
        duration: 0.3,
        ease: 'back.out',
        onComplete: () => {
          gsap.set('#ArenaRoundNumber', {
            y: -50,
            text: round + 1,
            onComplete: () => {
              setRound(round + 1);
              gsap.to('#ArenaRoundNumber', {
                y: 0,
                duration: 0.3,
                ease: 'back.out',
              });
            },
          });
        },
      }
    );
  };

  const winnerAnimation = (position) => {
    if (position === 'left') {
      gsap.to(`#LeftCharacterContainer`, {
        xPercent: -50, // translate(-50%, 0%)와 동일
        left: '50%',
        scale: Math.min(1.0 + 0.1 * leftWinCount, 2.0), // 기존 scale 유지
        zIndex: 10,
        duration: 0.5,
        ease: 'power1.inOut',
      });
      gsap.to(`#ArenaSectionLeft`, {
        x: '50%',
        zIndex: 10,
        duration: 0.5,
        delay: 0.1,
        ease: 'power1.inOut',
      });
    } else {
      gsap.to(`#RightCharacterContainer`, {
        xPercent: -50,
        left: '50%',
        scale: Math.min(1.0 + 0.1 * rightWinCount, 2.0),
        zIndex: 10,
        duration: 0.5,
        ease: 'power1.inOut',
      });
      gsap.to(`#ArenaSectionRight`, {
        x: '-50%',
        zIndex: 10,
        duration: 0.5,
        delay: 0.1,
        ease: 'power1.inOut',
      });
    }

    gsap.set(`#ArenaRoundNumber, #ArenaRoundText, #ArenaWinCountInfo`, {
      display: 'none',
      text: '',
      onComplete: () => {
        gsap.to(`#ArenaRoundText`, {
          display: 'flex',
          duration: 0.01,
          ease: 'power1.inOut',
          onComplete: () => {
            gsap.to(`#ArenaRoundText`, {
              text: 'WINNER!!!',
              duration: 0.5,
              delay: 1,
              ease: 'power1.inOut',
              // onComplete: () => {
              //   const chars = new SplitType("#ArenaRoundText", { types: "lines, words, chars" }).chars;
              //   gsap.fromTo("#ArenaRoundText",{
              //     y: 3,
              //   },
              //   {
              //     y: -3,
              //     duration: 0.5,
              //     repeat: -1,
              //     ease: "circ.out",
              //   });
              // }
            });
          },
        });
      },
    });
  };

  return (
    <Container>
      <InfoDiv>
        <WinCountInfo id="ArenaWinCountInfo">
          {leftWinCount > 0 && (
            <>
              <WinCountImg src={KillImg} />
              <WinCountText>x {leftWinCount}</WinCountText>
            </>
          )}
        </WinCountInfo>
        <GameInfo id="ArenaRoundInfo">
          <RoundText id="ArenaRoundText">ROUND</RoundText>
          <RoundNumber id="ArenaRoundNumber">{round}</RoundNumber>
        </GameInfo>
        <WinCountInfo id="ArenaWinCountInfo">
          {rightWinCount > 0 && (
            <>
              <WinCountImg src={KillImg} />
              <WinCountText>x {rightWinCount}</WinCountText>
            </>
          )}
        </WinCountInfo>
      </InfoDiv>
      <SelectionContainer>
        <SelectionLeft id="ArenaSectionLeft">
          <SDiv
            id="ArenaLeftButton"
            width="90%"
            height="90%"
            innerHeight="80%"
            backgroundColor="#f4cc9a"
            shadowColor="#bb8f66"
            textColor={theme.color.black}
            textSize="3vw"
            outline="2.5px"
            boxShadowOffset="8px"
            onClick={() => handleClick('left')}
            hoverAnimation={false}
          >
            <ChickenBrand>{leftChicken?.brand}</ChickenBrand>
            <ChickenName>{leftChicken?.chickenname}</ChickenName>
          </SDiv>
        </SelectionLeft>
        <SelectionRight id="ArenaSectionRight">
          <SDiv
            id="ArenaRightButton"
            width="90%"
            height="90%"
            innerHeight="80%"
            backgroundColor="#f4cc9a"
            shadowColor="#bb8f66"
            textColor={theme.color.black}
            textSize="3vw"
            outline="2.5px"
            boxShadowOffset="8px"
            onClick={() => handleClick('right')}
            hoverAnimation={false}
          >
            <ChickenBrand>{rightChicken?.brand}</ChickenBrand>
            <ChickenName>{rightChicken?.chickenname}</ChickenName>
          </SDiv>
        </SelectionRight>
      </SelectionContainer>
      {blockClickEvent && <Overlay />}
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 30%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-top: 15px solid #644e3c;
`;

const InfoDiv = styled.div`
  width: 100%;
  height: 20%;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.black};
  background-color: #7f6441;
`;

const GameInfo = styled.div`
  width: 20%;
  /* height: 100%; */
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.white};
  font-size: clamp(20px, 2vw, 40px);
  position: relative;
  overflow: hidden;
  /* border: 1px solid red; */
`;

const RoundText = styled.div`
  font-size: clamp(20px, 2vw, 40px);
`;

const RoundNumber = styled.div`
  width: 30px;
  font-size: clamp(20px, 2vw, 40px);
  margin-left: 0.5vw;
  /* border: 1px solid red; */
`;

const WinCountInfo = styled.div`
  width: 30%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid blue; */
`;

const WinCountImg = styled.img`
  height: 50%;
  object-fit: cover;
`;

const WinCountText = styled.div`
  margin-left: 0.5vw;
  color: ${(props) => props.theme.color.white};
  font-size: clamp(15px, 1.5vw, 40px);
`;

const SelectionContainer = styled.div`
  width: 100%;
  height: 80%;
  justify-content: center;
  /* align-items: center; */
  background-color: #7f6441;
  overflow: hidden;
`;
const SelectionLeft = styled.div`
  width: 50%;
  height: 90%;
  justify-content: center;
  align-items: center;
  /* background-color: ${(props) => props.theme.color.black}; */
  /* border: 1px solid red; */
`;

const SelectionRight = styled.div`
  width: 50%;
  height: 90%;
  justify-content: center;
  align-items: center;
  /* background-color: ${(props) => props.theme.color.black}; */
`;

const ChickenBrand = styled.div`
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 40px);
  /* margin-bottom: 10px; */
`;

const ChickenName = styled.div`
  justify-content: center;
  font-size: clamp(20px, 3vw, 60px);
  font-family: 'CookieRun-Black';
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 9999;
  background: transparent;
  pointer-events: all;
`;

export default Selection;
